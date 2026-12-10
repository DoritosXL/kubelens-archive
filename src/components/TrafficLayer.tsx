import { useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from 'react';
import { SPAWN_MS } from '../config';
import { chainPath, hopPath, svcToPod, visitPath, visitorToSvc, type Geometry, type Point } from '../sim/geometry';
import { SPEED_FACTOR } from '../sim/sim';
import type { AppName, Pod, SimState } from '../sim/types';

type ReqKind = 'visit' | 'plain' | 'mtls' | 'blocked';

interface Request {
  id: number;
  born: number;
  dur: number;
  kind: ReqKind;
  d: string;
}

/** Pod id → time a request lands on it (drives the green "hit" flash). */
export type Hits = MutableRefObject<Record<string, number>>;

/** Unique request ids. (Date.now() + Math.random() collides at timestamp precision.) */
let nextRequestId = 0;

const VISIT_GAP = { Quiet: 900, Busy: 380, Rush: 170 } as const;

const DOT: Record<ReqKind, [string, string, string]> = {
  visit: ['var(--brand)', 'var(--stark-ink-900)', 'none'],
  plain: ['var(--surface-raised)', 'var(--stark-ink-900)', 'none'],
  mtls: ['var(--stark-green-500)', 'var(--stark-green-600)', '0 0 0 3px rgba(46,158,100,0.3)'],
  blocked: ['var(--danger)', 'var(--stark-red-600)', '0 0 0 3px rgba(215,68,62,0.3)'],
};

interface Props {
  geo: Geometry;
  sim: SimState;
  fit: number;
  hits: Hits;
  /** Service whose routes to draw while traffic is paused (hovered or pinned). */
  focus: AppName | null;
}

/** Faint Service→pod lines plus request dots travelling along them. */
export function TrafficLayer({ geo, sim, fit, hits, focus }: Props) {
  const [reqs, setReqs] = useState<Request[]>([]);
  const latest = useRef({ geo, sim });
  latest.current = { geo, sim };
  const rr = useRef<Partial<Record<AppName, number>>>({});
  const last = useRef<Record<string, number>>({});

  useEffect(() => {
    const id = window.setInterval(() => {
      const { geo: g, sim: s } = latest.current;
      if (!s.traffic || !s.animations) {
        setReqs(prev => (prev.length ? [] : prev));
        return;
      }
      const now = Date.now();
      const k = SPEED_FACTOR[s.speed];
      const fresh: Request[] = [];

      const pick = (app: AppName): Pod | null => {
        const ready = s.pods.filter(p => p.app === app && p.phase === 'Running' && g.pods[p.id]);
        if (!ready.length) return null;
        rr.current[app] = ((rr.current[app] ?? 0) + 1) % ready.length;
        return ready[rr.current[app]!];
      };
      const send = (key: string, gap: number, build: () => Omit<Request, 'id' | 'born'> | null) => {
        if (now - (last.current[key] ?? 0) <= gap * k) return;
        last.current[key] = now;
        const r = build();
        if (r) fresh.push({ id: ++nextRequestId, born: now, ...r });
      };

      const fs = g.svc.frontend;
      const cs = g.svc.cart;
      const vgap = s.hpa ? VISIT_GAP[s.level] : 650;

      if (g.visitor && fs)
        send('visit', vgap, () => {
          const p = pick('frontend');
          if (!p) return null;
          hits.current[p.id] = now + 1400 * k;
          return { dur: 1400 * k, kind: 'visit', d: visitPath(g.visitor!, fs, g.pods[p.id]) };
        });
      if (cs && s.cartDeps)
        send('cart', 900, () => {
          const f = pick('frontend');
          const p = pick('cart');
          if (!f || !p) return null;
          if (!s.ambient) {
            hits.current[p.id] = now + 1500 * k;
            return { dur: 1500 * k, kind: f.mesh && p.mesh ? 'mtls' : 'plain', d: hopPath(g.pods[f.id], cs, g.pods[p.id]) };
          }
          // Ambient: out through the source node's ztunnel, via the waypoint if
          // cart has one, and in through the destination node's ztunnel.
          const zt = (node: string | null) => (node ? g.zt[node] : undefined);
          const wp = s.waypoint ? s.pods.find(q => q.app === 'waypoint' && q.phase === 'Running' && g.pods[q.id]) : undefined;
          const stops = [g.pods[f.id], zt(f.node), { x: cs.x, y: cs.b }, wp && g.pods[wp.id], zt(p.node), g.pods[p.id]].filter(
            (x): x is Point => !!x,
          );
          const dur = (wp ? 2300 : 1900) * k;
          hits.current[p.id] = now + dur;
          if (wp) hits.current[wp.id] = now + dur * 0.6;
          return { dur, kind: 'mtls', d: chainPath(stops) };
        });
      if (cs && s.curl)
        send('curl', 1200, () => {
          const u = s.pods.find(p => p.app === 'curl' && p.phase === 'Running' && g.pods[p.id]);
          const p = pick('cart');
          if (!u || !p) return null;
          if (!s.mtls) hits.current[p.id] = now + 1500 * k;
          return { dur: 1500 * k, kind: s.mtls ? 'blocked' : 'plain', d: hopPath(g.pods[u.id], cs, g.pods[p.id]) };
        });

      setReqs(prev => {
        const alive = prev.filter(r => now - r.born < r.dur + 60);
        if (!fresh.length && alive.length === prev.length) return prev;
        return [...alive, ...fresh];
      });
    }, SPAWN_MS);
    return () => window.clearInterval(id);
  }, [hits]);

  const still = !sim.animations;
  const lines: Line[] = [];
  Object.entries(geo.svc).forEach(([app, sv]) => {
    if (!sv) return;
    // In ambient mode, still cart traffic is drawn through the ztunnels below.
    const routed = still && focus === app && (app === 'frontend' ? sim.traffic : !sim.ambient);
    sim.pods
      .filter(p => p.app === app && p.phase === 'Running' && geo.pods[p.id])
      .forEach(p =>
        lines.push(
          routed
            ? { key: app + p.id, d: svcToPod(sv, geo.pods[p.id]), route: app === 'cart' ? (p.mesh ? 'mtls' : 'plain') : 'visit' }
            : { key: app + p.id, d: svcToPod(sv, geo.pods[p.id]), stroke: app === 'cart' ? 'var(--stark-purple-500)' : 'var(--stark-ink-400)', opacity: 0.4 },
        ),
      );
  });
  const wp = sim.ambient && sim.waypoint ? sim.pods.find(p => p.app === 'waypoint' && p.phase === 'Running' && geo.pods[p.id]) : undefined;
  if (wp && geo.svc.cart)
    lines.push({ key: 'waypoint', d: svcToPod(geo.svc.cart, geo.pods[wp.id]), stroke: 'var(--stark-ink-800)', opacity: 0.5 });
  if (sim.traffic && geo.visitor && geo.svc.frontend)
    lines.push(
      still && focus === 'frontend'
        ? { key: 'visitor', d: visitorToSvc(geo.visitor, geo.svc.frontend), route: 'visit' }
        : { key: 'visitor', d: visitorToSvc(geo.visitor, geo.svc.frontend), stroke: 'var(--stark-ink-400)', opacity: 0.5 },
    );
  if (still && focus === 'cart') lines.push(...stillRoutes(geo, sim, wp));

  const size = Math.max(6, Math.round(10 * Math.min(1, fit)));

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        {still && <RouteMarkers />}
        {lines.map(l =>
          'route' in l ? (
            <path
              key={l.key}
              data-route={l.route}
              d={l.d}
              fill="none"
              stroke={ROUTE[l.route].stroke}
              strokeWidth={2}
              strokeDasharray={ROUTE[l.route].dash}
              opacity={0.8}
              markerEnd={`url(#kl-route-${l.route})`}
            />
          ) : (
            <path key={l.key} d={l.d} fill="none" stroke={l.stroke} strokeWidth={1.5} opacity={l.opacity} />
          ),
        )}
      </svg>
      {!still &&
        reqs.map(r => (
          <Dot key={r.id} req={r} size={size} />
        ))}
    </div>
  );
}

type Line = { key: string; d: string; stroke: string; opacity: number } | { key: string; d: string; route: ReqKind };

/** Still routes use the dots' colours: blue visitors, plain calls, green mTLS, red blocked. */
const ROUTE: Record<ReqKind, { stroke: string; dash?: string }> = {
  visit: { stroke: 'var(--brand)' },
  plain: { stroke: 'var(--stark-ink-700)', dash: '6 4' },
  mtls: { stroke: 'var(--stark-green-500)' },
  blocked: { stroke: 'var(--danger)', dash: '6 4' },
};

/** Arrowheads per route colour; blocked calls end in a cross instead. */
function RouteMarkers() {
  return (
    <defs>
      {(Object.keys(ROUTE) as ReqKind[]).map(kind => (
        <marker
          key={kind}
          id={`kl-route-${kind}`}
          viewBox="0 0 10 10"
          refX={kind === 'blocked' ? 5 : 8}
          refY={5}
          markerWidth={9}
          markerHeight={9}
          markerUnits="userSpaceOnUse"
          orient={kind === 'blocked' ? '0' : 'auto'}
        >
          {kind === 'blocked' ? (
            <path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke={ROUTE[kind].stroke} strokeWidth={2.4} strokeLinecap="round" />
          ) : (
            <path d="M0 1L10 5L0 9z" fill={ROUTE[kind].stroke} />
          )}
        </marker>
      ))}
    </defs>
  );
}

/**
 * While paused and cart's Service is in focus, the calls between pods are drawn as still arrows along
 * the routes the dots would travel: frontend → cart (through the ztunnels and
 * waypoint in ambient mode) and the test pod's call, ending in a cross when
 * strict mTLS blocks it.
 */
function stillRoutes(geo: Geometry, sim: SimState, wp: Pod | undefined): Line[] {
  const cs = geo.svc.cart;
  if (!cs) return [];
  const out: Line[] = [];
  const running = (app: AppName) => sim.pods.filter(p => p.app === app && p.phase === 'Running' && geo.pods[p.id]);
  const svcBottom = { x: cs.x, y: cs.b };
  const zt = (node: string | null) => (node ? geo.zt[node] : undefined);
  const stops = (...xs: Array<Point | undefined>) => xs.filter((x): x is Point => !!x);

  if (sim.cartDeps) {
    for (const f of running('frontend')) {
      const d = sim.ambient
        ? chainPath(stops(geo.pods[f.id], zt(f.node), svcBottom))
        : `M${geo.pods[f.id].x} ${geo.pods[f.id].y} C${geo.pods[f.id].x} ${geo.pods[f.id].y - 60}, ${cs.x} ${cs.b + 60}, ${cs.x} ${cs.b}`;
      out.push({ key: 'call' + f.id, d, route: sim.ambient || f.mesh ? 'mtls' : 'plain' });
    }
    if (sim.ambient)
      for (const p of running('cart'))
        out.push({ key: 'in' + p.id, d: chainPath(stops(svcBottom, wp && geo.pods[wp.id], zt(p.node), geo.pods[p.id])), route: 'mtls' });
  }

  const u = sim.curl ? running('curl')[0] : undefined;
  const target = running('cart')[0];
  if (u && target) out.push({ key: 'curl', d: hopPath(geo.pods[u.id], cs, geo.pods[target.id]), route: sim.mtls ? 'blocked' : 'plain' });
  return out;
}

/** Same curve as --ease-in-out, applied to the whole trip. */
const EASE_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';
const SAMPLES = 48;

let sampler: SVGPathElement | null = null;

/** Evenly spaced points along an SVG path (by length, like offset-distance). */
const sampled = new Map<string, Point[]>();

function samplePath(d: string): Point[] {
  const hit = sampled.get(d);
  if (hit) return hit;
  if (sampled.size > 200) sampled.clear(); // paths change when the layout does
  if (!sampler) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';
    sampler = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svg.append(sampler);
    document.body.append(svg);
  }
  sampler.setAttribute('d', d);
  const len = sampler.getTotalLength();
  const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const p = sampler!.getPointAtLength((len * i) / SAMPLES);
    return { x: p.x, y: p.y };
  });
  sampled.set(d, points);
  return points;
}

/**
 * One request travelling along its path. Animated with transform and opacity
 * only, so the browser runs it on the compositor instead of re-styling and
 * repainting on the main thread every frame (offset-path can't be composited).
 */
function Dot({ req: r, size }: { req: Request; size: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const half = el.offsetWidth / 2;
    const frames = samplePath(r.d).map(p => ({ transform: `translate(${p.x - half}px, ${p.y - half}px)` }));
    el.style.transform = frames[0].transform;
    const anims = [el.animate(frames, { duration: r.dur, easing: EASE_IN_OUT, fill: 'forwards' })];
    if (r.kind === 'blocked') anims.push(el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: r.dur * 0.7, fill: 'forwards' }));
    return () => anims.forEach(a => a.cancel());
    // A request never changes after it's created (it's keyed by id).
  }, []);
  const [bg, border, shadow] = DOT[r.kind];
  return (
    <div
      ref={ref}
      className="kl-dot"
      data-kind={r.kind}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: size,
        height: size,
        borderRadius: '50%',
        background: bg,
        border: `1.5px solid ${border}`,
        boxShadow: shadow,
        willChange: 'transform',
      }}
    />
  );
}
