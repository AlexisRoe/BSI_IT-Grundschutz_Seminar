import { describe, expect, it } from "vitest";
import { optionOrder } from "./option-order.utils";

describe("optionOrder", () => {
  it("returns a permutation of the four option indexes", () => {
    for (let i = 0; i < 50; i++) {
      expect([...optionOrder(`q-${i}`, "seed")].sort()).toEqual([0, 1, 2, 3]);
    }
  });

  it("is deterministic per question id and seed", () => {
    expect(optionOrder("p06-01", "exam-1")).toEqual(optionOrder("p06-01", "exam-1"));
  });

  it("varies with the seed", () => {
    const orders = new Set(
      Array.from({ length: 20 }, (_, i) => optionOrder("p06-01", `s${i}`).join("")),
    );
    expect(orders.size).toBeGreaterThan(5);
  });

  it("places each original option first roughly equally often", () => {
    const firsts = [0, 0, 0, 0];
    const n = 4000;
    for (let i = 0; i < n; i++) {
      const first = optionOrder(`q-${i}`, "x")[0] ?? 0;
      firsts[first] = (firsts[first] ?? 0) + 1;
    }
    for (const count of firsts) {
      expect(count / n).toBeGreaterThan(0.2);
      expect(count / n).toBeLessThan(0.3);
    }
  });
});
