import { buildings, type Building } from './faculties';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

type Events = {
  progress: (percent: number) => void;
  ready: () => void;
  open: (building: Building) => void;
  motion: (running: boolean) => void;
  fail: (reason: 'no-webgl' | 'load-error') => void;
};
export type CampusController = {
  stop: () => void;
  toggle: () => void;
  hover: (building: Building | null) => void;
  depart: (building: Building, after?: () => void) => void;
  restore: () => void;
  dispose: () => void;
};

const { clamp, degToRad, radToDeg } = T.MathUtils;
function local(x: number, y: number, z: number) {
  return new T.Vector3(34.48 + .625*x + .78062475*y, z, -27.69 + .78062475*x - .625*y);
}

async function fetchModel(signal: AbortSignal, progress: Events['progress']) {
  const response = await fetch('/models/v2/campus-v1.glb', { signal });
  if (!response.ok) throw new Error('Campus HTTP ' + response.status);

  const length = Number(response.headers.get('content-length'));
  let data: ArrayBuffer;
  if (response.body && length > 0 && length <= 5 * 1024 * 1024) {
    const reader = response.body.getReader();
    // HTTP compression may make Content-Length smaller than the decoded model.
    const chunks: Uint8Array[] = [];
    let received = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > 5 * 1024 * 1024) throw new Error('Oversize campus');
      chunks.push(value);
      progress(Math.min(99, Math.floor(100 * received / length)));
    }
    data = new ArrayBuffer(received);
    const bytes = new Uint8Array(data);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
  } else {
    data = await response.arrayBuffer();
  }
  if (data.byteLength > 5 * 1024 * 1024 || data.byteLength < 12 || new DataView(data).getUint32(0) !== 0x676c5446) {
    throw new Error('Invalid GLB header');
  }
  return (await new GLTFLoader().parseAsync(data, '')).scene;
}

function freeModel(model: T.Object3D) {
  const materials = new Set<T.Material>();
  const textures = new Set<T.Texture>();
  model.traverse(child => {
    if (!(child instanceof T.Mesh)) return;
    child.geometry.dispose();
    for (const material of [child.material].flat()) materials.add(material);
  });
  for (const material of materials) {
    for (const value of Object.values(material)) if (value instanceof T.Texture) textures.add(value);
    material.dispose();
  }
  textures.forEach(texture => {
    texture.dispose();
    if (typeof ImageBitmap !== 'undefined' && texture.image instanceof ImageBitmap) texture.image.close();
  });
}


async function fetchSky(signal: AbortSignal) {
  const result = await fetch('/models/campus-v1-env.hdr', { signal });
  if (!result.ok) throw new Error('Missing campus sky');
  const map = new HDRLoader().parse(await result.arrayBuffer());
  if (!map.data || !map.width || !map.height) throw new Error('Invalid campus sky');
  const sky = new T.DataTexture(map.data, map.width, map.height, T.RGBAFormat, map.type);
  sky.colorSpace = T.LinearSRGBColorSpace;
  sky.minFilter = sky.magFilter = T.LinearFilter;
  sky.flipY = true;
  sky.needsUpdate = true;
  return sky;
}

// The two Cycles bakes use the second UV set. One draw per material batch,
// with the same sky in the glazing as in the film.
function lightCampus(scene: T.Scene, model: T.Object3D, hdr: T.DataTexture, faculties: Map<Building, T.Object3D>) {
  hdr.mapping=T.EquirectangularReflectionMapping
  scene.environment=hdr
  scene.environmentRotation.y=-96.195*Math.PI/180
  scene.environmentIntensity=.13
  scene.fog=new T.Fog(0x9eafc6,345,1690)
  // Camera-space sky tint over measured cloud detail. Keep the reflection map unmodified.
  const dome=new T.Mesh(new T.SphereGeometry(1750,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{clouds:{value:hdr}},
    vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
    fragmentShader:`uniform sampler2D clouds;
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        vec2 uv=vec2(atan(d.z,d.x)*0.15915494+0.233,asin(d.y)*0.31830989+0.5);
        vec3 c=texture2D(clouds,vec2(fract(uv.x),uv.y)).rgb;
        float f=smoothstep(-0.045,0.151,d.y);
        vec3 sky=mix(vec3(.59,.729,.84),vec3(.038,.178,.407),f);
        gl_FragColor=vec4(sky*(.76+.185*min(c,vec3(2.))),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  dome.frustumCulled=false;dome.renderOrder=99
  scene.add(dome)
  const light=new T.DirectionalLight(0xffe0ba,.85)
  light.position.set(-.646,.172,.743)
  scene.add(light,new T.HemisphereLight(0xf8faff,0x796652,.065),model)
  const highlighted = new Map<Building, T.MeshStandardMaterial[]>();
  const originals = new Set<T.Material>();
  const seen = new Set<T.MeshStandardMaterial>();
  model.traverse(o => {
    if (!(o instanceof T.Mesh) || !(o.material instanceof T.MeshStandardMaterial)) return;
    const m = o.material;
    if (seen.has(m)) return;
    seen.add(m);
    if(m.aoMap){
     m.lightMap=m.aoMap;m.aoMap=null;m.lightMap.colorSpace=T.SRGBColorSpace
     m.lightMapIntensity=m.name==='Gravel'?4.68:3.5
    }
    if(m.map)m.map.anisotropy=4
    if(/Glass|Band|Pyramid|Chrome/.test(m.name)){m.envMap=hdr;m.envMapRotation.y=scene.environmentRotation.y;m.envMapIntensity=.46}
    if(m.name==='Canopy'){m.alphaTest=.078;m.emissiveMap=m.map;m.emissive.setRGB(.327,.357,.346)}
  });
  for (const [building, faculty] of faculties) {
    const group: T.MeshStandardMaterial[] = [];
    highlighted.set(building, group);
    faculty.traverse(o => {
      if (!(o instanceof T.Mesh) || !(o.material instanceof T.MeshStandardMaterial)) return;
      originals.add(o.material);
      o.material = o.material.clone();
      group.push(o.material);
    });
  }
  model.traverse(o => { if (o instanceof T.Mesh) originals.delete(o.material); });
  originals.forEach(m => m.dispose());
  return highlighted;
}

export function createCampus(canvas: HTMLCanvasElement, markers: Map<Building, HTMLButtonElement>, events: Events): CampusController | null {
  let renderer: T.WebGLRenderer;
  try {
    const context = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!context) throw new Error('WebGL unavailable');
    renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  } catch {
    events.fail('no-webgl');
    return null;
  }
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(39, 16/9, 1.4, 1950);
  const pointer = new T.Vector2();
  const ray = new T.Raycaster();
  const center = local(-4, -16, 4);
  const labels = buildings.map(building => ({
    marker: markers.get(building)!, point: local(building.anchor[0], building.anchor[1], building.anchor[2]), x: 0, y: 0,
  }));
  const projection = new T.Vector3();
  const destination = new T.Vector3();
  let arrived: (() => void) | undefined;
  const target = new T.Vector3();
  const faculties = new Map<Building, T.Object3D>();
  const solids: T.Object3D[] = [];
  let sky: T.DataTexture | undefined;
  let highlighted = new Map<Building, T.MeshStandardMaterial[]>();
  let hot: Building | null = null;
  let angle = 0, tilt = degToRad(11.8), radius = 289;
  let frame = 0, previous = 0, launch = 0;
  let running = !motion.matches, onscreen = false, ready = false;
  let leaving = false, dirty = true;
  let width = 0, height = 0, portrait = 0;

  function requestDraw() {
    if (!frame && faculties.size && onscreen && !signal.aborted && !document.hidden && (!leaving || launch)) {
      frame = requestAnimationFrame(draw);
    }
  }
  function stop() {
    if (running) events.motion(false);
    running = false;
    previous = 0;
  }
  function hover(building: Building | null) {
    if (building === hot || leaving) return;
    if (hot) highlighted.get(hot)?.forEach(m => m.emissive.setRGB(0, 0, 0));
    hot = building;
    canvas.style.cursor = hot ? 'pointer' : '';
    if (hot) highlighted.get(hot)?.forEach(m => m.emissive.setRGB(.075, .104, .065));
    dirty = true;
    requestDraw();
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const cap = Math.sqrt(2_400_000 / (width * height));
    renderer.setPixelRatio(Math.min(devicePixelRatio, Math.min(width, height) < 640 ? 1.5 : 2, cap));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    portrait = 1 - T.MathUtils.smoothstep(camera.aspect, .55, 1.25);
    center.copy(local(-4 - 3*portrait, -16, 4 + 4*portrait));
    // Preserve the west-facing framing on wide displays. In portrait keep
    // both entrances equidistant from the centre of rotation.
    const span = T.MathUtils.lerp(Math.tan(degToRad(19.5)) * (16/9), .395, portrait);
    camera.fov = radToDeg(2 * Math.atan(span / camera.aspect));
    camera.updateProjectionMatrix();
    dirty = true;
    requestDraw();
  }
  function draw(now: number) {
    frame = 0;
    if (!onscreen || document.hidden || signal.aborted || !width || !height) return;
    const dt = previous ? Math.min(.125, (now - previous) / 1000) : 0;
    previous = now;
    if (running && !hot && !leaving) {
      angle += dt * Math.PI / 43;
      dirty = true;
    }
    if (!dirty && !launch) return;
    const t = launch ? clamp((now - launch) / 1000, 0, 1) : 0;
    const ease = t*t*(3-2*t);
    const a = angle + ease * Math.atan2(-Math.sin(angle), Math.cos(angle));
    const b = T.MathUtils.lerp(tilt + portrait * .15, .64, ease);
    const r = T.MathUtils.lerp(radius, 76, ease);
    target.copy(center).lerp(destination, ease);
    camera.position.copy(local(r*Math.sin(a)*Math.cos(b), -r*Math.cos(a)*Math.cos(b), r*Math.sin(b)));
    camera.position.sub(local(0, 0, 0)).add(target);
    camera.lookAt(target);
    try { renderer.render(scene, camera); }
    catch { events.fail('load-error'); return; }
    dirty = false;
    if (t >= 1) {
      launch = 0;
      arrived?.();
      arrived = undefined;
    }
    if (!leaving) {
      const minY = height < 500 ? 105 : 164;
      for (const label of labels) {
        projection.copy(label.point).project(camera);
        const edge = (label.marker.offsetWidth || 136) / 2 + 8;
        label.x = clamp((projection.x + 1)*width/2, edge, width-edge);
        label.y = clamp((1-projection.y)*height/2 - 16, minY, height-128);
      }
      // Stack the farther roof's label above the nearer one at end-on views.
      const [a, b] = labels;
      if (Math.abs(a.x-b.x) < (a.marker.offsetWidth + b.marker.offsetWidth)/2 + 12 && Math.abs(a.y-b.y) < 70) {
        const [upper, lower] = a.y < b.y ? [a,b] : [b,a];
        upper.y = Math.max(minY, lower.y-70);
        lower.y = upper.y+70;
      }
      for (const { marker, x, y } of labels) {
        marker.style.left = x + 'px';
        marker.style.top = y + 'px';
      }
    }
    if (!ready) {
      ready = true;
      events.motion(running);
      events.ready();
      dirty = true;
      requestDraw();
    }
    if ((running && !hot) || launch) requestDraw();
  }
  function hit(x: number, y: number) {
    if (!ready || leaving) return null;
    const rect = canvas.getBoundingClientRect();
    pointer.set(2*(x-rect.left)/rect.width - 1, 1 - 2*(y-rect.top)/rect.height);
    ray.setFromCamera(pointer, camera);
    const match = ray.intersectObjects(solids, true)[0];
    if (!match) return null;
    for (const [building, root] of faculties) {
      if (root.getObjectById(match.object.id)) return building;
    }
    return null;
  }
  function move(dx: number, dy: number, zoom = 1) {
    if (leaving || !ready) return;
    if (running) stop();
    hover(null);
    angle -= dx * .007;
    radius = clamp(radius * zoom, 154, 375);
    tilt = clamp(tilt + dy * .005, Math.max(.195, Math.asin(40/radius)), 1.09);
    dirty = true;
    requestDraw();
  }
  window.addEventListener('keydown', e => {
    if (!ready || leaving || e.code !== 'Space' || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.target instanceof Element && e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
    e.preventDefault();
    stop();
  }, { signal });
  canvas.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    switch (e.key) {
      case 'ArrowRight': move(-25,0); break;
      case 'ArrowLeft': move(25,0); break;
      case 'ArrowUp': move(0,17); break;
      case 'ArrowDown': move(0,-17); break;
      case '+': case '=': move(0,0,.86); break;
      case '-': case '_': move(0,0,1/.86); break;
      default: return;
    }
    e.preventDefault();
  }, { signal });
  const contacts = new Map<number, T.Vector2>();
  let dragged = false;
  const span = () => {
    const [a,b] = contacts.values();
    return Math.max(1, a.distanceTo(b));
  };
  canvas.addEventListener('pointerdown', e => {
    if (leaving || !ready || e.button || contacts.size >= 2) return;
    stop();
    dragged = contacts.size > 0;
    contacts.set(e.pointerId, new T.Vector2(e.clientX, e.clientY));
    canvas.setPointerCapture(e.pointerId);
  }, { signal });
  canvas.addEventListener('pointermove', e => {
    const last = contacts.get(e.pointerId);
    if (!last) {
      if (!contacts.size && e.pointerType === 'mouse') hover(hit(e.clientX, e.clientY));
      return;
    }
    const dx = e.clientX - last.x, dy = e.clientY - last.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    const pinch = contacts.size === 2;
    const before = pinch ? span() : 0;
    last.set(e.clientX, e.clientY);
    if (pinch) move(dx/2, dy/2, before/span());
    else move(dx, e.pointerType === 'touch' ? 0 : dy);
  }, { signal });
  canvas.addEventListener('pointerup', e => {
    const last = contacts.get(e.pointerId);
    contacts.delete(e.pointerId);
    if (last && !dragged && Math.hypot(e.clientX-last.x,e.clientY-last.y) < 6) {
      const building = hit(e.clientX, e.clientY);
      if (building) events.open(building);
    }
  }, { signal });
  for (const event of ['pointercancel','lostpointercapture'] as const) {
    canvas.addEventListener(event, e => { contacts.delete(e.pointerId); }, { signal });
  }
  canvas.addEventListener('pointerleave', () => hover(null), { signal });
  canvas.addEventListener('wheel', e => {
    if (leaving || !ready || e.ctrlKey) return;
    e.preventDefault();
    move(0,0,Math.exp(clamp(e.deltaY * (e.deltaMode ? .035 : .0012), -.45, .45)));
  }, { passive: false, signal });
  canvas.addEventListener('webglcontextlost', () => {
    if (!signal.aborted && !leaving) events.fail('no-webgl');
  }, { signal });
  function wake() { previous = 0; dirty = true; requestDraw(); }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    if (onscreen) wake();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', wake, { signal });
  motion.addEventListener('change', () => { if (motion.matches) stop(); }, { signal });
  resize();

  async function load() {
    const [model, env] = await Promise.allSettled([fetchModel(signal, events.progress), fetchSky(signal)]);
    if (model.status === 'rejected' || env.status === 'rejected' || signal.aborted) {
      if (model.status === 'fulfilled') freeModel(model.value);
      if (env.status === 'fulfilled') env.value.dispose();
      if (!signal.aborted) events.fail('load-error');
      return;
    }
    sky = env.value;
    scene.add(model.value);
    for (const building of buildings) {
      const root = model.value.getObjectByName(building.node);
      if (!root) throw new Error('Missing ' + building.node);
      faculties.set(building, root);
      solids.push(root);
    }
    for (const name of ['RECTORATE', 'DORMITORY', 'CANTEEN']) {
      const root = model.value.getObjectByName(name);
      if (root) solids.push(root);
    }
    highlighted = lightCampus(scene, model.value, sky, faculties);
    requestDraw();
  }
  load().catch(() => { if (!signal.aborted) events.fail('load-error'); });

  return {
    stop, hover,
    toggle() {
      if (running) stop();
      else {
        running = true;
        events.motion(true);
        wake();
      }
    },
    depart(building, after) {
      stop();
      hover(null);
      leaving = true;
      const [x, y] = building.anchor;
      destination.copy(local(x, y, 9));
      arrived = after;
      launch = after ? performance.now() : 0;
      if (after) requestDraw();
    },
    restore() {
      leaving = false;
      arrived = undefined;
      launch = 0;
      resize();
      wake();
    },
    dispose() {
      if (signal.aborted) return;
      lifetime.abort();
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      for (const id of contacts.keys()) if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
      freeModel(scene);
      sky?.dispose();
      scene.clear();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
