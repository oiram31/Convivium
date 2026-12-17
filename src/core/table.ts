// Géométrie de la table de Paris (B4) et visibilité précalculée (B4 bis).

export type Point = { x: number; y: number };

/** Places : 0..3 = G1..G4 (x = 0), 4..7 = D1..D4 (x = 2), rangées y = 1..4. */
export const SEATS: Point[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: i < 4 ? 0 : 2, y: (i % 4) + 1 }));

/** Positions de l'hôte, dans l'ordre de l'anneau (B4). */
export const HOST_POSITIONS = ['H0', 'B0', 'B1', 'B2', 'B3', 'H1', 'B7', 'B6', 'B5', 'B4'] as const;
export const H0 = 0;

const hostPoint = (name: string): Point => {
  if (name === 'H0') return { x: 1, y: 0 };
  if (name === 'H1') return { x: 1, y: 5 };
  const seat = SEATS[Number(name.slice(1))]!;
  return { x: seat.x === 0 ? -1 : 3, y: seat.y };
};
export const HOST_POINTS: Point[] = HOST_POSITIONS.map(hostPoint);

/** Place derrière laquelle se trouve l'hôte, ou null (H0, H1). */
export function seatBehind(hostPos: number): number | null {
  const name = HOST_POSITIONS[hostPos]!;
  return name[0] === 'B' ? Number(name.slice(1)) : null;
}

export const moveHost = (hostPos: number, steps: number): number => (((hostPos + steps) % 10) + 10) % 10;

export const row = (seat: number) => seat % 4;
export const isLeft = (seat: number) => seat < 4;
/** Distance entre places : |rangée a − rangée b| + 1 si côtés différents (B4). */
export const distance = (a: number, b: number) => Math.abs(row(a) - row(b)) + (isLeft(a) !== isLeft(b) ? 1 : 0);
export const facing = (seat: number) => (seat + 4) % 8;
export const above = (seat: number): number | null => (row(seat) > 0 ? seat - 1 : null);
export const below = (seat: number): number | null => (row(seat) < 3 ? seat + 1 : null);

// --- Vision (B4 bis) ---

/** Points visibles : 0..7 = places, 8..17 = positions de l'hôte. Cibles : idem + 18 = centre. */
export const hostPointIndex = (hostPos: number) => 8 + hostPos;
export const CENTRE_POINT = 18;
const POINTS: Point[] = [...SEATS, ...HOST_POINTS];
const TARGET_POINTS: Point[] = [...POINTS, { x: 1, y: 2.5 }];

/** Obstacles de Paris : le surtout de table (bouquet). */
const OBSTACLES = [{ x0: 0.6, x1: 1.4, y0: 2.3, y1: 2.7 }];

/** Vrai si le segment a→b traverse le rectangle (algorithme de Liang-Barsky). */
function segmentHitsRect(a: Point, b: Point, r: { x0: number; x1: number; y0: number; y1: number }): boolean {
  const dx = b.x - a.x, dy = b.y - a.y;
  let t0 = 0, t1 = 1;
  const clip = (p: number, q: number) => {
    if (p === 0) return q >= 0;
    const t = q / p;
    if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
    else { if (t < t0) return false; if (t < t1) t1 = t; }
    return true;
  };
  return clip(-dx, a.x - r.x0) && clip(dx, r.x1 - a.x) && clip(-dy, a.y - r.y0) && clip(dy, r.y1 - a.y) && t0 <= t1;
}

/** Types de cône : angle demi-ouverture (degrés) et portée. */
export const CONES = [
  { angle: 35, range: 3.5 }, // normal
  { angle: 50, range: 3.5 }, // perspicacité 5
  { angle: 35, range: 2 },   // myope
  { angle: 50, range: 2 },   // myope et perspicacité 5
] as const;

function computeSees(cone: { angle: number; range: number }, viewer: number, target: Point, p: Point): boolean {
  const eye = SEATS[viewer]!;
  const vx = p.x - eye.x, vy = p.y - eye.y;
  const dist = Math.hypot(vx, vy);
  if (dist === 0 || dist > cone.range + 1e-9) return false;
  const forward = isLeft(viewer) ? 1 : -1; // les invités de gauche font face à +x
  if (vx * forward < 0) return false;      // jamais derrière lui
  const tx = target.x - eye.x, ty = target.y - eye.y;
  const cos = (vx * tx + vy * ty) / (dist * Math.hypot(tx, ty));
  if (Math.acos(Math.min(1, Math.max(-1, cos))) * (180 / Math.PI) > cone.angle + 1e-9) return false;
  return !OBSTACLES.some((r) => segmentHitsRect(eye, p, r));
}

/** vis[cône][invité][cible][point], calculé une fois au chargement. */
export const VIS: boolean[][][][] = CONES.map((cone) =>
  SEATS.map((_, viewer) =>
    TARGET_POINTS.map((target, t) =>
      POINTS.map((p, i) => t !== viewer && computeSees(cone, viewer, target, p) && i !== viewer),
    ),
  ),
);
