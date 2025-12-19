import { describe, it, expect } from "vitest";
import { randomInt, randomBytes } from "../../src/node/randomInt.js";

describe("randomInt", () => {
  it("returns a value within the specified range", () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(1, 6);
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(6);
    }
  });

  it("returns min when min equals max", () => {
    expect(randomInt(5, 5)).toBe(5);
  });

  it("handles negative ranges", () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(-10, -1);
      expect(result).toBeGreaterThanOrEqual(-10);
      expect(result).toBeLessThanOrEqual(-1);
    }
  });

  it("handles ranges crossing zero", () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(-5, 5);
      expect(result).toBeGreaterThanOrEqual(-5);
      expect(result).toBeLessThanOrEqual(5);
    }
  });

  it("throws RangeError when min > max", () => {
    expect(() => randomInt(10, 5)).toThrow(RangeError);
    expect(() => randomInt(10, 5)).toThrow(
      "min (10) cannot be greater than max (5)"
    );
  });

  it("throws TypeError for non-integer values", () => {
    expect(() => randomInt(1.5, 6)).toThrow(TypeError);
    expect(() => randomInt(1, 6.5)).toThrow(TypeError);
  });

  it("returns integers", () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(0, 1000);
      expect(Number.isInteger(result)).toBe(true);
    }
  });
});

describe("randomBytes", () => {
  it("returns a Uint8Array of the specified length", () => {
    const result = randomBytes(32);
    expect(result).toBeInstanceOf(Uint8Array);
    expect(result.length).toBe(32);
  });

  it("returns empty Uint8Array for length 0", () => {
    const result = randomBytes(0);
    expect(result).toBeInstanceOf(Uint8Array);
    expect(result.length).toBe(0);
  });

  it("throws RangeError for negative length", () => {
    expect(() => randomBytes(-1)).toThrow(RangeError);
  });

  it("throws TypeError for non-integer length", () => {
    expect(() => randomBytes(1.5)).toThrow(TypeError);
  });

  it("generates different values on each call", () => {
    const a = randomBytes(16);
    const b = randomBytes(16);
    // It's theoretically possible for them to be equal, but astronomically unlikely
    expect(a).not.toEqual(b);
  });

  it("generates values in the full byte range", () => {
    // Generate enough bytes to likely see all values
    const bytes = randomBytes(10000);
    const seen = new Set(bytes);
    // Should see at least half of possible byte values
    expect(seen.size).toBeGreaterThan(128);
  });
});
