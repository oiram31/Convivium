// Hasard déterministe (B5) : un générateur à graine pour la génération,
// et un hash sans état pour tous les tirages d'un tour.

/** Générateur mulberry32 : renvoie une fonction qui donne des flottants dans [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rotl = (x: number, r: number) => (x << r) | (x >>> (32 - r));

/** Hash 32 bits non signé de plusieurs entiers (style murmur3). */
export function hash(...nums: number[]): number {
  let h = 0x9747b28c;
  for (const n of nums) {
    let k = Math.imul(n | 0, 0xcc9e2d51);
    k = Math.imul(rotl(k, 15), 0x1b873593);
    h = (Math.imul(rotl(h ^ k, 13), 5) + 0xe6546b64) | 0;
  }
  h ^= nums.length * 4;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** Flottant dans [0, 1) tiré par hash. */
export const hashFloat = (...nums: number[]): number => hash(...nums) / 4294967296;

/** Sels des tirages, pour qu'ils ne se recoupent pas. */
export const SALT = { bavard: 1, gourmand: 2, autre: 3, tri: 4, tirage: 5, ecoute: 6 } as const;
