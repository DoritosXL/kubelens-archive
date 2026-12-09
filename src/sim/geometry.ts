export interface Point {
  x: number;
  y: number;
}

/** Service pill: centre x, top and bottom y. */
export interface ServiceAnchor {
  x: number;
  t: number;
  b: number;
}

/** Screen positions (relative to the app root) the traffic layer draws between. */
export interface Geometry {
  visitor?: Point;
  svc: Partial<Record<string, ServiceAnchor>>;
  pods: Record<string, Point>;
}

/** Read anchor positions from the DOM. Returns null until a frontend Service exists. */
export function measureGeometry(root: HTMLElement): Geometry | null {
  const cr = root.getBoundingClientRect();
  const g: Geometry = { svc: {}, pods: {} };

  root.querySelectorAll('[data-explain^="service"]').forEach(el => {
    const key = el.getAttribute('data-explain')!;
    const r = el.getBoundingClientRect();
    g.svc[key === 'service' ? 'frontend' : key.split(':')[1]] = {
      x: (r.left + r.right) / 2 - cr.left,
      t: r.top - cr.top,
      b: r.bottom - cr.top,
    };
  });

  const vis = root.querySelector('[data-explain="visitor"]');
  if (vis) {
    const r = vis.getBoundingClientRect();
    g.visitor = { x: r.right - 36 - cr.left, y: r.bottom - 4 - cr.top };
  }

  root.querySelectorAll('[data-explain^="pod:"]').forEach(el => {
    const id = el.getAttribute('data-explain')!.slice(4);
    const r = el.getBoundingClientRect();
    g.pods[id] = { x: (r.left + r.right) / 2 - cr.left, y: r.top + 4 - cr.top };
  });

  return g.svc.frontend ? g : null;
}

/** Service → pod curve. */
export const svcToPod = (sv: ServiceAnchor, p: Point) =>
  `M${sv.x} ${sv.b} C${sv.x} ${sv.b + 50}, ${p.x} ${p.y - 50}, ${p.x} ${p.y}`;

/** Visitor → top of Service. */
export const visitorToSvc = (v: Point, sv: ServiceAnchor) =>
  `M${v.x} ${v.y} C${v.x} ${v.y + 70}, ${sv.x} ${sv.t - 70}, ${sv.x} ${sv.t}`;

/** Visitor → through the Service → pod. */
export const visitPath = (v: Point, sv: ServiceAnchor, p: Point) =>
  `${visitorToSvc(v, sv)} L${sv.x} ${sv.b} C${sv.x} ${sv.b + 50}, ${p.x} ${p.y - 50}, ${p.x} ${p.y}`;

/** Pod → up to the bottom of a Service → down to another pod. */
export const hopPath = (a: Point, sv: ServiceAnchor, p: Point) =>
  `M${a.x} ${a.y} C${a.x} ${a.y - 60}, ${sv.x} ${sv.b + 60}, ${sv.x} ${sv.b} C${sv.x} ${sv.b + 50}, ${p.x} ${p.y - 50}, ${p.x} ${p.y}`;
