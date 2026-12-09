import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type CSSProperties } from 'react';
import { ACTION_SETTLE_MS, PATH_DELAY_MS, TICK_MS } from './config';
import { Menu } from './components/Menu';
import { Narrative, type NarrativeHandlers } from './components/Narrative';
import { NextMarker } from './components/NextMarker';
import { Scene, type SceneHandlers } from './components/Scene';
import { TrafficLayer } from './components/TrafficLayer';
import { useInspect } from './hooks/useInspect';
import { measureGeometry, type Geometry } from './sim/geometry';
import { reducer } from './sim/sim';
import { bootState, loadProgress, saveProgress } from './sim/progress';
import type { SimState } from './sim/types';
import { BEATS, LAST_BEAT, at } from './story/beats';
import { describe } from './story/info';
import { NO_RING, RING } from './story/palette';

type Travel = 'out' | 'in' | null;

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

function isNextReady(s: SimState, travel: Travel, now: number) {
  const B = BEATS[s.beat];
  if (B.end || travel) return false;
  return B.act ? s.did && now - s.didAt > ACTION_SETTLE_MS : now - s.beatAt > PATH_DELAY_MS;
}

export function App() {
  const [sim, dispatch] = useReducer(reducer, undefined, () => bootState(loadProgress()));
  const [fit, setFit] = useState(1);
  const [wide, setWide] = useState(true);
  const [travel, setTravel] = useState<Travel>(null);
  const [menu, setMenu] = useState(false);
  const [geo, setGeo] = useState<Geometry | null>(null);

  const rootRef = useRef<HTMLElement>(null);
  const narrRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const hits = useRef<Record<string, number>>({});

  const closeMenu = useCallback(() => setMenu(false), []);
  const inspect = useInspect(rootRef, narrRef, closeMenu);

  // Pick up where you left off after a refresh.
  useEffect(() => saveProgress({ beat: sim.beat, seen: sim.seen, speed: sim.speed }), [sim.beat, sim.seen, sim.speed]);

  // Latest values for timers and listeners.
  const latest = useRef({ sim, fit, travel });
  latest.current = { sim, fit, travel };

  /** Fit the scene to the stage, pick the layout, and read traffic anchors. */
  const measure = useCallback(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!root || !scene || !stage) return;
    const { sim: s, fit: cur, travel: tr } = latest.current;

    // Beats with a card in the panel (YAML, comparison) keep the side panel longer.
    const panelCard = BEATS[s.beat].act === 'apply' || BEATS[s.beat].act === 'compare' || BEATS[s.beat].id === 'choose';
    setWide(root.clientWidth >= 1000 || (panelCard && root.clientWidth >= 720));
    if (tr) return;

    const r = scene.getBoundingClientRect();
    const natH = r.height / cur;
    const natW = r.width / cur;
    const cs = getComputedStyle(stage);
    const aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const ah = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const max = s.beat === 0 ? 1.5 : 1.15;
    const f = Math.max(0.3, Math.min(max, ah / natH, aw / natW));
    if (natH > 0 && Math.abs(f - cur) > 0.04) setFit(f);

    setGeo(s.beat >= at('service') ? measureGeometry(root) : null);
    inspect.prune(key => !!root.querySelector(`[data-explain="${CSS.escape(key)}"]`));
  }, [inspect.prune]);

  // Simulation tick + measurement.
  useEffect(() => {
    const id = window.setInterval(() => {
      dispatch({ type: 'tick', now: Date.now() });
      measure();
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [measure]);

  // Re-measure on resize and right after a beat change.
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => measure());
    if (rootRef.current) ro.observe(rootRef.current);
    if (sceneRef.current) ro.observe(sceneRef.current);
    return () => ro.disconnect();
  }, [measure]);
  useLayoutEffect(measure, [sim.beat, measure]);

  const goTo = useCallback(
    (beat: number) => {
      dispatch({ type: 'goTo', beat, now: Date.now() });
      inspect.reset();
      setMenu(false);
      setGeo(null);
    },
    [inspect.reset],
  );

  const advance = useCallback(() => {
    const { sim: s, travel: tr } = latest.current;
    if (tr || s.beat >= LAST_BEAT) return;
    setTravel('out');
    window.setTimeout(() => {
      goTo(latest.current.sim.beat + 1);
      setTravel('in');
      window.setTimeout(() => setTravel(null), 40);
    }, 420);
  }, [goTo]);

  // Keyboard: → next, ← back, Esc unpin/close; Esc×3 or Konami unlocks every beat.
  useEffect(() => {
    let escs: number[] = [];
    let kon: string[] = [];
    const unlock = () => {
      dispatch({ type: 'unlockAll' });
      setMenu(true);
      inspect.unpin();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /input|textarea/i.test(e.target.tagName)) return;
      const { sim: s, travel: tr } = latest.current;
      if (e.key === 'ArrowRight' && isNextReady(s, tr, Date.now())) advance();
      if (e.key === 'ArrowLeft' && s.beat > 0) goTo(s.beat - 1);
      if (e.key === 'Escape') {
        const now = Date.now();
        escs = escs.filter(t => now - t < 900).concat(now);
        if (escs.length >= 3) {
          escs = [];
          unlock();
          return;
        }
        setMenu(false);
        inspect.unpin();
      }
      kon = kon.concat(e.key).slice(-KONAMI.length);
      if (kon.join() === KONAMI.join()) {
        kon = [];
        unlock();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance, goTo, inspect.unpin]);

  const sceneHandlers = useMemo<SceneHandlers>(
    () => ({
      deletePod: id => dispatch({ type: 'deletePod', id, now: Date.now() }),
      power: id => dispatch({ type: 'power', id, now: Date.now() }),
      scale: delta => dispatch({ type: 'scale', delta, now: Date.now() }),
      addNode: () => dispatch({ type: 'addNode' }),
    }),
    [],
  );

  const narrativeHandlers = useMemo<NarrativeHandlers>(
    () => ({
      runPod: () => dispatch({ type: 'runPod', now: Date.now() }),
      deleteAny: () => {
        const running = latest.current.sim.pods.filter(p => p.phase === 'Running');
        if (running.length) dispatch({ type: 'deletePod', id: running[Math.floor(Math.random() * running.length)].id, now: Date.now() });
      },
      startTraffic: () => dispatch({ type: 'startTraffic', now: Date.now() }),
      installIstio: () => dispatch({ type: 'installIstio', now: Date.now() }),
      enableSidecars: () => dispatch({ type: 'enableSidecars', now: Date.now() }),
      requireMtls: () => dispatch({ type: 'requireMtls', now: Date.now() }),
      enableAmbient: () => dispatch({ type: 'enableAmbient', now: Date.now() }),
      addWaypoint: () => dispatch({ type: 'addWaypoint', now: Date.now() }),
      setLevel: level => dispatch({ type: 'setLevel', level }),
      setDraft: delta => dispatch({ type: 'setDraft', delta }),
      apply: () => dispatch({ type: 'apply', now: Date.now() }),
      restart: () => goTo(0),
    }),
    [goTo],
  );

  const now = Date.now();
  const outline = (key: string) => (inspect.hoverKey === key || inspect.pin === key ? RING : NO_RING);
  const isHit = (id: string) => {
    const h = hits.current[id];
    return !!h && now >= h && now - h < 500;
  };

  const shownKey = inspect.peek ?? inspect.pin;
  const info = shownKey ? describe(shownKey, sim) : null;
  const nextReady = isNextReady(sim, travel, now);
  const nextBeat = BEATS[sim.beat + 1];

  const cam: [string, number, string] =
    travel === 'out'
      ? ['translate(-70px, -30px) scale(0.96)', 0.25, 'transform 420ms var(--ease-in-out), opacity 420ms']
      : travel === 'in'
        ? ['translate(70px, 30px) scale(1.03)', 0.25, 'none']
        : ['none', 1, 'transform 700ms var(--ease-out), opacity 600ms'];

  const rootStyle: CSSProperties = { flexDirection: wide ? 'row' : 'column' };
  const narrStyle: CSSProperties = {
    width: wide ? 'clamp(320px, 34vw, 400px)' : '100%',
    padding: wide ? '40px 8px 40px 48px' : '28px 64px 4px 28px',
  };

  return (
    <main ref={rootRef} className="kl-root" style={rootStyle}>
      <section ref={narrRef} className="kl-narrative" style={narrStyle}>
        <Narrative
          sim={sim}
          wide={wide}
          info={info}
          infoPinned={!inspect.peek && !!inspect.pin}
          infoStamp={`${inspect.stamp}-${shownKey}`}
          on={narrativeHandlers}
        />
      </section>

      <section ref={stageRef} className="kl-stage" style={{ padding: wide ? '56px 48px 96px 24px' : '12px 24px 88px' }}>
        <div
          ref={sceneRef}
          className="kl-scene"
          style={{ zoom: fit, transform: cam[0], opacity: cam[1], transition: cam[2] }}
        >
          <Scene sim={sim} now={now} outline={outline} isHit={isHit} on={sceneHandlers} />
        </div>
      </section>

      {geo && !travel && sim.beat >= at('service') && <TrafficLayer key={sim.beat} geo={geo} sim={sim} fit={fit} hits={hits} />}

      {nextReady && nextBeat && <NextMarker title={nextBeat.ch ? `New chapter: ${nextBeat.ch}` : nextBeat.t} onNext={advance} />}

      <Menu
        open={menu}
        beat={sim.beat}
        seen={sim.seen}
        speed={sim.speed}
        onToggle={() => setMenu(m => !m)}
        onGoTo={goTo}
        onSpeed={speed => dispatch({ type: 'setSpeed', speed })}
        onRestart={() => goTo(0)}
      />
    </main>
  );
}
