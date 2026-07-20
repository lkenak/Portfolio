/**
 * Value noise 2D déterministe, sans dépendance.
 * Sert au champ de vecteurs du fond génératif et au lab Flow Field Studio.
 */

const TWO_32 = 4294967295;

function hash2D(x: number, y: number, seed: number): number {
  let h = (seed | 0) + x * 374761393 + y * 668265263;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / TWO_32; // [0, 1]
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Bruit continu en [0, 1] pour des coordonnées réelles quelconques. */
export function valueNoise2D(x: number, y: number, seed = 0): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smoothstep(x - xi);
  const v = smoothstep(y - yi);

  const tl = hash2D(xi, yi, seed);
  const tr = hash2D(xi + 1, yi, seed);
  const bl = hash2D(xi, yi + 1, seed);
  const br = hash2D(xi + 1, yi + 1, seed);

  const top = tl + (tr - tl) * u;
  const bottom = bl + (br - bl) * u;
  return top + (bottom - top) * v;
}

/** Fractional Brownian motion — plusieurs octaves de valueNoise2D, en [0, 1]. */
export function fbm2D(x: number, y: number, octaves = 3, seed = 0): number {
  let sum = 0;
  let amplitude = 0.5;
  let frequency = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(x * frequency, y * frequency, seed + i * 101) * amplitude;
    norm += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return sum / norm;
}
