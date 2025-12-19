import { describe, it, expect } from "vitest";
import { dice } from "../../src/core/dice.js";

describe("dice", () => {
  describe("single die", () => {
    it("returns a value between 1 and sides", () => {
      for (let i = 0; i < 100; i++) {
        const result = dice(6);
        expect(result).toBeGreaterThanOrEqual(1);
        expect(result).toBeLessThanOrEqual(6);
      }
    });

    it("returns an integer", () => {
      for (let i = 0; i < 100; i++) {
        const result = dice(20);
        expect(Number.isInteger(result)).toBe(true);
      }
    });

    it("works with d1 (always returns 1)", () => {
      for (let i = 0; i < 10; i++) {
        expect(dice(1)).toBe(1);
      }
    });
  });

  describe("multiple dice with total", () => {
    it("returns sum in valid range", () => {
      for (let i = 0; i < 100; i++) {
        const result = dice(6, 3);
        expect(result).toBeGreaterThanOrEqual(3); // min: 1+1+1
        expect(result).toBeLessThanOrEqual(18); // max: 6+6+6
      }
    });

    it("explicit total mode works the same", () => {
      for (let i = 0; i < 50; i++) {
        const result = dice(6, 2, "total");
        expect(result).toBeGreaterThanOrEqual(2);
        expect(result).toBeLessThanOrEqual(12);
      }
    });
  });

  describe("multiple dice with rolls", () => {
    it("returns array of correct length", () => {
      const result = dice(6, 5, "rolls");
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(5);
    });

    it("each roll is in valid range", () => {
      const result = dice(20, 10, "rolls");
      for (const roll of result) {
        expect(roll).toBeGreaterThanOrEqual(1);
        expect(roll).toBeLessThanOrEqual(20);
        expect(Number.isInteger(roll)).toBe(true);
      }
    });

    it("single die with rolls mode returns array of 1", () => {
      const result = dice(6, 1, "rolls");
      expect(result).toHaveLength(1);
      expect(result[0]).toBeGreaterThanOrEqual(1);
      expect(result[0]).toBeLessThanOrEqual(6);
    });
  });

  describe("validation", () => {
    it("throws RangeError for sides < 1", () => {
      expect(() => dice(0)).toThrow(RangeError);
      expect(() => dice(-1)).toThrow(RangeError);
      expect(() => dice(0)).toThrow("at least 1 side");
    });

    it("throws RangeError for count < 1", () => {
      expect(() => dice(6, 0)).toThrow(RangeError);
      expect(() => dice(6, -1)).toThrow(RangeError);
      expect(() => dice(6, 0)).toThrow("at least 1 die");
    });

    it("throws RangeError for non-integer sides", () => {
      expect(() => dice(6.5)).toThrow(RangeError);
      expect(() => dice(6.5)).toThrow("integer");
    });

    it("throws RangeError for non-integer count", () => {
      expect(() => dice(6, 2.5)).toThrow(RangeError);
      expect(() => dice(6, 2.5)).toThrow("integer");
    });
  });
});

