import { useCallback, useEffect, useRef, useState } from 'react';
import type { CampusController } from './campusScene';
import { buildings, faculties, type Building, type FacultyId } from './faculties';
import './campus3d.css';

export { faculties, type FacultyId } from './faculties';

export type Campus3DFailReason = 'no-webgl' | 'load-error' | 'timeout';

export type Campus3DProps = {
  /** The visitor chose "Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike". The page opens the museum. */
  onOpenFimk: () => void;
  /** "Fakulteti Ekonomik". The page does not pass it yet, so the button shows "së shpejti". */
  onOpenEkonomik?: () => void;
  onOpenFaculty?: (id: FacultyId) => void;
  openFaculties?: FacultyId[];
  /** 3D cannot run here. The page goes straight to the museum. Called at most once. */
  onFail: (reason: Campus3DFailReason) => void;
};

type Stage = 'loading' | 'campus' | 'film' | 'choice';
const base = '/models/campus-v1';
const upright = '(orientation: portrait) and (max-width: 767px)';
function filmPosition({ framing }: Building, time: number) {
  const i = framing.findIndex(([t]) => t > time);
  if (i < 0) return framing[framing.length - 1][1];
  if (!i) return framing[0][1];
  const [from, left] = framing[i - 1], [to, right] = framing[i];
  const u = (time - from) / (to - from);
  return left + (right - left) * u * u * (3 - 2 * u);
}
const smallScreen = '(max-width: 767px), (max-height: 500px) and (pointer: coarse)';
const announcements: Record<Stage, string> = {
  loading: 'Po ngarkohet kampusi',
  campus: 'Kampusi është gati. Zgjidh një ndërtesë për të parë hyrjen.',
  film: 'Po luhet videoja',
  choice: 'Zgjidh fakultetin',
};

export default function Campus3D({ onOpenFimk, onOpenEkonomik, onOpenFaculty, openFaculties, onFail }: Campus3DProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const markers = useRef(new Map<Building, HTMLButtonElement>());
  const [building, setBuilding] = useState<Building>(buildings[0]);
  const [moving, setMoving] = useState(false);
  const touchStart = useRef<{ x: number, y: number } | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const scene = useRef<CampusController | null>(null);
  const mode = useRef<Stage>('loading');
  const failed = useRef(false);
  const timeout = useRef(0);
  const attempt = useRef(0);
  const returning = useRef(false);
  const [stage, setStage] = useState<Stage>('loading');
  const surround = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  const enter = useCallback((next: Stage) => {
    mode.current = next;
    setStage(next);
  }, []);
  const choose = useCallback(() => {
    if (mode.current !== 'film') return;
    window.clearTimeout(timeout.current);
    attempt.current++;
    video.current?.pause();
    setPlaying(false);
    enter('choice');
  }, [enter]);
  const watchdog = useCallback(() => {
    window.clearTimeout(timeout.current);
    if (mode.current === 'film') timeout.current = window.setTimeout(choose, 4000);
  }, [choose]);
  const start = useCallback((destination: Building) => {
    if (mode.current !== 'campus') return;
    setBuilding(destination);
    enter('film');
    const clip = video.current;
    if (!clip) { choose(); return; }
    const id = ++attempt.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    clip.src = matchMedia(smallScreen).matches ? destination.mobile : destination.film;
    clip.muted = true;
    // Fetch during the glide. A skip invalidates this attempt, including a late play rejection.
    const play = () => {
      if (attempt.current !== id || mode.current !== 'film') return;
      watchdog();
      try {
        void clip.play().catch(() => { if (attempt.current === id) choose(); });
      } catch { choose(); }
    };
    watchdog();
    scene.current?.depart(destination, reduced ? undefined : play);
    if (reduced) play();
  }, [choose, enter, watchdog]);

  useEffect(() => {
    const surface = canvas.current, clip = video.current;
    if (!surface || !clip || failed.current) return;
    let active = true;
    const fail = (reason: Campus3DFailReason) => {
      if (!active || failed.current) return;
      failed.current = true;
      clearTimeout(timer);
      scene.current?.dispose();
      scene.current = null;
      onFail(reason);
    };
    const timer = window.setTimeout(() => fail('timeout'), 20000);
    import('./campusScene').then(({ createCampus }) => {
      if (!active || failed.current) return;
      scene.current = createCampus(surface, markers.current, {
        motion: setMoving,
        progress: setProgress,
        ready() {
          clearTimeout(timer);
          enter('campus');
        },
        open: start, fail,
      });
    }).catch(() => fail('load-error'));
    return () => {
      active = false;
      clearTimeout(timer);
      clearTimeout(timeout.current);
      mode.current = 'loading';
      scene.current?.dispose();
      scene.current = null;
      clip.pause();
      if (clip.hasAttribute('src')) { clip.removeAttribute('src'); clip.load(); }
    };
  }, [onFail, enter, start]);

  useEffect(() => {
    if (stage === 'campus' && returning.current) {
      returning.current = false;
      scene.current?.restore();
      markers.current.get(building)?.focus({ preventScroll: true });
    }
    if (stage === 'choice') first.current?.focus({ preventScroll: true });
    if (stage === 'film') skip.current?.focus({ preventScroll: true });
  }, [stage, building]);

  // Track playback, including seeks and changes of orientation, without
  // re-rendering React. The entrance still uses the same final key.
  useEffect(() => {
    const clip = video.current, entrance = still.current;
    if (!clip || !entrance) return;
    entrance.style.setProperty('--film-x', filmPosition(building, Infinity) + '%');
    if (stage !== 'film') return;
    const portrait = matchMedia(upright);
    let frame = 0;
    const update = () => {
      if (!portrait.matches) return;
      clip.style.setProperty('--film-x', filmPosition(building, clip.currentTime) + '%');
      frame = requestAnimationFrame(update);
    };
    const rotate = () => {
      cancelAnimationFrame(frame);
      update();
    };
    rotate();
    portrait.addEventListener('change', rotate);
    return () => {
      cancelAnimationFrame(frame);
      portrait.removeEventListener('change', rotate);
    };
  }, [stage, building]);

  // The soft surround is only used for wider screens.
  useEffect(() => {
    const screen = surround.current, clip = video.current, entrance = still.current;
    if (!screen || !clip || !entrance || (stage !== 'film' && stage !== 'choice')) return;
    const paint = screen.getContext('2d', { alpha: false });
    if (!paint) return;
    const exact = matchMedia('(aspect-ratio: 16/9)');
    const portrait = matchMedia(upright);
    const update = () => {
      if (exact.matches || portrait.matches) return;
      if (stage === 'choice' && entrance.naturalWidth) paint.drawImage(entrance, 0, 0, 80, 45);
      else if (clip.readyState >= 2) paint.drawImage(clip, 0, 0, 80, 45);
    };
    update();
    const id = stage === 'film' ? window.setInterval(update, 120) : undefined;
    exact.addEventListener('change', update);
    portrait.addEventListener('change', update);
    entrance.addEventListener('load', update);
    return () => {
      clearInterval(id);
      exact.removeEventListener('change', update);
      portrait.removeEventListener('change', update);
      entrance.removeEventListener('load', update);
    };
  }, [stage, building]);

  function back() {
    returning.current = true;
    enter('campus');
  }
  const campus = stage === 'campus', film = stage === 'film', choice = stage === 'choice';
  return (
    <div className="mz3d-campus" data-step={stage} data-building={building.id}>
      <span className="mz-visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {announcements[stage]}{film || choice ? ' · ' + building.label : ''}
      </span>
      <div className="mz3d-stage">
        <canvas ref={canvas} className="mz3d-canvas" role="img" tabIndex={campus ? 0 : -1}
          aria-hidden={!campus}
          aria-label={`Kampusi i UMIB-së nga lart. Zgjidh ${buildings.map(b => b.label).join(' ose ')}. Rrotulloje me shigjetat, afroje me plus dhe largoje me minus. Shtyp hapësirën për të ndalur lëvizjen.`} />
        {stage === 'loading' && <>
          <img className="mz3d-poster" src={base + '.jpg'} alt="" />
          <span className="mz3d-status">Po ngarkohet kampusi{progress ? ' · ' + progress + '%' : '…'}</span>
        </>}
        {buildings.map(b => <button key={b.id} type="button" data-id={b.id}
          ref={el => { if (el) markers.current.set(b, el); else markers.current.delete(b); }} hidden={!campus} className="mz3d-marker"
          onMouseEnter={() => scene.current?.hover(b)} onMouseLeave={() => scene.current?.hover(null)}
          onFocus={() => scene.current?.stop()} onClick={() => start(b)}
          onPointerDown={e => {
            scene.current?.stop();
            touchStart.current = e.pointerType === 'touch' && e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
          }}
          onPointerCancel={() => { touchStart.current = null; }}
          onPointerUp={e => {
            // A browser may suppress the first click after a swipe. Accept a
            // short tap directly while the video still has user activation.
            const down = touchStart.current;
            touchStart.current = null;
            if (down && e.pointerType === 'touch' && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) start(b);
          }}>
          {b.label}
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
            <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>)}
        {campus && <button className="mz3d-motion" type="button" onClick={() => scene.current?.toggle()}>
          <span aria-hidden="true">{moving ? 'Ⅱ' : '▶'}</span>
          {moving ? 'Ndalo lëvizjen' : 'Vazhdo lëvizjen'}
        </button>}
        <div className={'mz3d-media' + (choice || (film && playing) ? ' mz3d-visible' : '')}>
          <canvas className="mz3d-surround" width={80} height={45} ref={surround} aria-hidden="true" />
          <video ref={video} className="mz3d-film"
          muted playsInline preload="auto"
          aria-hidden={!film} aria-label={building.description}
          onError={choose} onEnded={choose} onWaiting={watchdog}
          onPlaying={() => { if (mode.current === 'film') { setPlaying(true); watchdog(); } }}
          onTimeUpdate={e => { if (e.currentTarget.currentTime > 0) watchdog(); }} />
          <img ref={still} className="mz3d-entrance" src={building.still} hidden={!choice}
          alt={building.alt} />
        </div>

        {choice && <button type="button" className="mz3d-back" onClick={back}>
          <span aria-hidden="true">←</span> Kthehu te kampusi
        </button>}
      </div>
      {film && <button type="button" ref={skip} className="mz3d-skip" onClick={choose}>
        Kalo videon <span aria-hidden="true">→</span>
      </button>}
      <small className="mz3d-credit">
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
      </small>
      {choice && <div className="mz3d-choices" role="group" aria-label="Zgjidh fakultetin">
        {faculties.filter(f => f.building === building.id).map(({ id, name }, index) => {
          const legacy = id === 'fimk' ? onOpenFimk : id === 'ekonomik' ? onOpenEkonomik : undefined;
          const open = legacy ?? (onOpenFaculty && openFaculties?.includes(id) ? () => onOpenFaculty(id) : undefined);
          return <button key={id} data-id={id} type="button" ref={index === 0 ? first : undefined}
            className={open ? 'mz3d-primary' : undefined} aria-disabled={!open} onClick={open}>
            {name}
            {open ? <span aria-hidden="true">→</span> : <small>së shpejti</small>}
          </button>;
        })}
      </div>}
    </div>
  );
}
