import { useEffect, useRef, useState, type CSSProperties, type MutableRefObject } from 'react';
import { SPAWN_MS } from '../config';
import { hopPath, svcToPod, visitPath, visitorToSvc, type Geometry } from '../sim/geometry';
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
}

/** Faint Service→pod lines plus request dots travelling along them. */
export function TrafficLayer({ geo, sim, fit, hits }: Props) {
  const [reqs, setReqs] = useState<Request[]>([]);
  const latest = useRef({ geo, sim });
  latest.current = { geo, sim };
  const rr = useRef<Partial<Record<AppName, number>>>({});
  const last = useRef<Record<string, number>>({});

  useEffect(() => {
    const id = window.setInterval(() => {
      const { geo: g, sim: s } = latest.current;
      if (!s.traffic) return;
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
        if (r) fresh.push({ id: now + Math.random(), born: now, ...r });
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
          hits.current[p.id] = now + 1500 * k;
          return { dur: 1500 * k, kind: f.mesh && p.mesh ? 'mtls' : 'plain', d: hopPath(g.pods[f.id], cs, g.pods[p.id]) };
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

  const lines: Array<{ key: string; d: string; stroke: string; opacity: number }> = [];
  Object.entries(geo.svc).forEach(([app, sv]) => {
    if (!sv) return;
    sim.pods
      .filter(p => p.app === app && p.phase === 'Running' && geo.pods[p.id])
      .forEach(p =>
        lines.push({
          key: app + p.id,
          d: svcToPod(sv, geo.pods[p.id]),
          stroke: app === 'cart' ? 'var(--stark-purple-500)' : 'var(--stark-ink-400)',
          opacity: 0.4,
        }),
      );
  });
  if (sim.traffic && geo.visitor && geo.svc.frontend)
    lines.push({ key: 'visitor', d: visitorToSvc(geo.visitor, geo.svc.frontend), stroke: 'var(--stark-ink-400)', opacity: 0.5 });

  const size = Math.max(6, Math.round(10 * Math.min(1, fit)));

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        {lines.map(l => (
          <path key={l.key} d={l.d} fill="none" stroke={l.stroke} strokeWidth={1.5} opacity={l.opacity} />
        ))}
      </svg>
      {reqs.map(r => {
        const [bg, border, shadow] = DOT[r.kind];
        const move = `kl-move ${r.dur}ms var(--ease-in-out) forwards`;
        const style: CSSProperties = {
          position: 'absolute',
          left: 0,
          top: 0,
          width: size,
          height: size,
          borderRadius: '50%',
          background: bg,
          border: `1.5px solid ${border}`,
          boxShadow: shadow,
          offsetPath: `path("${r.d}")`,
          offsetRotate: '0deg',
          animation: r.kind === 'blocked' ? `${move}, kl-fade 300ms ${r.dur * 0.7}ms reverse forwards` : move,
        };
        return <div key={r.id} style={style} />;
      })}
    </div>
  );
}
