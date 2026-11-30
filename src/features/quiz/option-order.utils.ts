import { type Rng, shuffle } from "@/ui";

/** FNV-1a 32-bit hash of a string. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Mulberry32: small deterministic PRNG returning values in [0, 1). */
function seededRng(seed: number): Rng {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh random seed, so each quiz pass shows a new option order. */
export function newOrderSeed(): string {
  return Math.random().toString(36).slice(2);
}

/**
 * Display order of the four answer options of a question (ADR 0024).
 * Returns original option indexes in the order they are shown; the same
 * question id and seed always give the same order.
 */
export function optionOrder(questionId: string, seed: string): number[] {
  return shuffle([0, 1, 2, 3], seededRng(hash(`${seed}:${questionId}`)));
}
