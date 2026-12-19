import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { CampusController } from './campusScene';
import './campus3d.css';

export type Campus3DFailReason = 'no-webgl' | 'load-error' | 'timeout';

export type Campus3DProps = {
  /** The visitor chose "Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike". The page opens the museum. */
  onOpenFimk: () => void;
  /** "Fakulteti Ekonomik". The page does not pass it yet, so the button shows "së shpejti". */
  onOpenEkonomik?: () => void;
  /** 3D cannot run here. The page goes straight to the museum. Called at most once. */
  onFail: (reason: Campus3DFailReason) => void;
};

type Stage = 'loading' | 'campus' | 'film' | 'choice';
const base = '/models/campus-v1';
const filmSource = () => base + (matchMedia('(max-width: 767px)').matches ? '-film-720.mp4' : '-film.mp4');
const announcements: Record<Stage, string> = {
  loading: 'Po ngarkohet kampusi',
  campus: 'Kampusi është gati. Zgjidh FIMK për të parë hyrjen.',
  film: 'Po luhet videoja',
  choice: 'Zgjidh fakultetin',
};

export default function Campus3D({ onOpenFimk, onOpenEkonomik, onFail }: Campus3DProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const marker = useRef<HTMLButtonElement>(null);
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
  const [rotating, setRotating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [filmUrl, setFilmUrl] = useState<string>();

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
  const play = useCallback(() => {
    const clip = video.current;
    enter('film');
    if (!clip || clip.error) { choose(); return; }
    const id = ++attempt.current;
    watchdog();
    // Start from the visitor's gesture, even on browsers with strict playback rules.
    try {
      clip.muted = true;
      clip.currentTime = 0;
      void clip.play().catch(() => { if (attempt.current === id) choose(); });
    } catch { choose(); }
  }, [choose, enter, watchdog]);
  const start = useCallback(() => {
    if (mode.current !== 'campus') return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.current?.depart(!reduced);
    // With reduced motion the film never starts by itself. "Shiko videon" plays it on request.
    if (reduced) enter('choice');
    else play();
  }, [enter, play]);

  useEffect(() => {
    const surface = canvas.current, label = marker.current, clip = video.current;
    if (!surface || !label || !clip || failed.current) return;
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
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function preference() {
      if (motion.matches) choose();
      else setFilmUrl(filmSource());
    }
    motion.addEventListener('change', preference);
    import('./campusScene').then(({ createCampus }) => {
      if (!active || failed.current) return;
      scene.current = createCampus(surface, label, {
        progress: setProgress,
        ready() {
          clearTimeout(timer);
          if (!motion.matches) setFilmUrl(filmSource());
          enter('campus');
        },
        rotating: setRotating, open: start, fail,
      });
    }).catch(() => fail('load-error'));
    return () => {
      active = false;
      clearTimeout(timer);
      clearTimeout(timeout.current);
      mode.current = 'loading';
      motion.removeEventListener('change', preference);
      scene.current?.dispose();
      scene.current = null;
      clip.pause();
      if (clip.hasAttribute('src')) { clip.removeAttribute('src'); clip.load(); }
    };
  }, [onFail, choose, enter, start]);

  useEffect(() => {
    if (stage === 'campus' && returning.current) {
      returning.current = false;
      scene.current?.restore();
      marker.current?.focus({ preventScroll: true });
    }
    if (stage === 'choice') first.current?.focus({ preventScroll: true });
    if (stage === 'film') skip.current?.focus({ preventScroll: true });
  }, [stage]);

  function watch() {
    // The film is not loaded yet with reduced motion. Set its address before play(), within the same tap.
    if (!filmUrl) flushSync(() => setFilmUrl(filmSource()));
    play();
  }
  function back() {
    returning.current = true;
    enter('campus');
  }
  const campus = stage === 'campus', film = stage === 'film', choice = stage === 'choice';
  return (
    <div className="mz3d-campus" data-step={stage}>
      <span className="mz-visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {announcements[stage]}
      </span>
      <div className="mz3d-stage">
        <canvas ref={canvas} className="mz3d-canvas" role="img" tabIndex={campus ? 0 : -1}
          aria-hidden={!campus}
          aria-label="Kampusi i UMIB-së nga lart. Rrotulloje me shigjetat. Afroje me plus dhe largoje me minus." />
        {stage === 'loading' && <>
          <img className="mz3d-poster" src={base + '.jpg'} alt="" />
          <span className="mz3d-status">Po ngarkohet kampusi{progress ? ' · ' + progress + '%' : '…'}</span>
        </>}
        <button type="button" ref={marker} hidden={!campus} className="mz3d-marker"
          onMouseEnter={() => scene.current?.hover(true)} onMouseLeave={() => scene.current?.hover(false)}
          onFocus={() => scene.current?.rotate(false)} onClick={start}>FIMK</button>
        <video ref={video} className={'mz3d-film' + (film && playing ? ' mz3d-playing' : '')}
          src={filmUrl} muted playsInline preload={filmUrl ? 'auto' : 'none'}
          aria-hidden={!film} aria-label="Video pa zë. Nga porta e universitetit kalojmë pranë Rektoratit dhe mbërrijmë te hyrja e FIMK-së."
          onError={choose} onEnded={choose} onWaiting={watchdog}
          onPlaying={() => { if (mode.current === 'film') { setPlaying(true); watchdog(); } }}
          onTimeUpdate={e => { if (e.currentTarget.currentTime > 0) watchdog(); }} />
        <img className="mz3d-entrance" src={base + '-entrance.jpg'} hidden={!choice}
          alt="Hyrja e FIMK-së dhe tabela e dy fakulteteve" />

        {choice && <button type="button" className="mz3d-back" onClick={back}>
          <span aria-hidden="true">←</span> Kthehu te kampusi
        </button>}
        {choice && <button type="button" className="mz3d-watch" onClick={watch}>
          <span aria-hidden="true">▷</span> Shiko videon
        </button>}
      </div>
      {film && <div className="mz3d-film-tools">
        <p>Video pa zë nga porta e universitetit deri te hyrja e FIMK-së.</p>
        <button type="button" ref={skip} className="mz3d-skip" onClick={choose}>
          Kalo videon <span aria-hidden="true">→</span>
        </button>
      </div>}
      {(campus || stage === 'loading') && <div className="mz3d-bar">
        <div className="mz3d-actions">
          <button type="button" className="mz3d-primary" disabled={!campus} onClick={start}>
            Hyr në FIMK <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="mz3d-motion" disabled={!campus}
            onClick={() => scene.current?.rotate(!rotating)}>
            <span aria-hidden="true">{rotating ? 'Ⅱ' : '▷'}</span>
            {rotating ? 'Ndalo lëvizjen' : 'Vazhdo lëvizjen'}
          </button>
        </div>
        <small>Model i thjeshtuar. Të dhënat e hartës:{' '}
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
        </small>
      </div>}
      {choice && <div className="mz3d-choices" role="group" aria-label="Zgjidh fakultetin">
        <button type="button" ref={first} className="mz3d-primary" onClick={onOpenFimk}>
          Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike <span aria-hidden="true">→</span>
        </button>
        <button type="button" aria-disabled={!onOpenEkonomik} onClick={onOpenEkonomik}>
          Fakulteti Ekonomik
          {!onOpenEkonomik && <small>së shpejti</small>}
        </button>
      </div>}
    </div>
  );
}
