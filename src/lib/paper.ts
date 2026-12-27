import { createRandom } from './random';

/** One-dimensional value noise in the range −1…1. */
function createNoise(seed: number) {
  const random = createRandom(seed);
  const lattice = Array.from({ length: 512 }, () => random() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const ease = f * f * (3 - 2 * f);
    const a = lattice[((i % 512) + 512) % 512];
    const b = lattice[(((i + 1) % 512) + 512) % 512];
    return a + (b - a) * ease;
  };
}

/** Distance of a torn edge from the ideal straight line, along that line. */
function createTear(seed: number, roughness: number) {
  const slow = createNoise(seed);
  const mid = createNoise(seed + 101);
  const fast = createNoise(seed + 202);
  return (x: number) =>
    roughness * (slow(x / 180) * 0.9 + mid(x / 48) * 0.42 + fast(x / 14) * 0.2);
}

type Point = [x: number, y: number];

/**
 * Writes points as one relative polyline in whole units. These paths are
 * inlined in the HTML, so every character counts.
 */
function toPath(points: Point[]) {
  let [x, y] = points[0].map(Math.round);
  const start = `M${x} ${y}l`;
  const steps = points.slice(1).map(point => {
    const [nextX, nextY] = point.map(Math.round);
    const step = `${nextX - x} ${nextY - y}`;
    x = nextX;
    y = nextY;
    return step;
  });
  return `${start}${steps.join(' ').replace(/ -/g, '-')}z`;
}

/** A strip whose top edge is torn and whose bottom edge, at `height`, is straight. */
export function tornEdge(
  width: number,
  height: number,
  seed: number,
  top: number,
  roughness: number
) {
  const tear = createTear(seed, roughness);
  const points: Point[] = [[0, height]];
  for (let x = 0; x <= width; x += 13) points.push([x, top + tear(x)]);
  points.push([width, height]);
  return toPath(points);
}

/** A scrap of paper torn on all four sides. */
export function tornScrap(
  width: number,
  height: number,
  seed: number,
  roughness: number,
  inset: number
) {
  const step = 15;
  const right = width - inset;
  const bottom = height - inset;
  const [top, east, south, west] = [0, 7, 14, 21].map(offset =>
    createTear(seed + offset, roughness)
  );
  const points: Point[] = [];

  for (let x = inset; x < right; x += step) points.push([x, inset + top(x)]);
  for (let y = inset; y < bottom; y += step) points.push([right + east(y), y]);
  for (let x = right; x > inset; x -= step) points.push([x, bottom + south(x)]);
  for (let y = bottom; y > inset; y -= step) points.push([inset + west(y), y]);
  return toPath(points);
}
