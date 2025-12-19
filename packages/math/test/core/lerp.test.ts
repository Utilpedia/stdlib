import { describe, it, expect } from "vitest";
import { lerp, inverseLerp } from "../../src/core/lerp.js";

describe("lerp", () => {
  it("returns start value when t = 0", () => {
    expect(lerp(0, 100, 0)).toBe(0);
    expect(lerp(-50, 50, 0)).toBe(-50);
  });

  it("returns end value when t = 1", () => {
    expect(lerp(0, 100, 1)).toBe(100);
    expect(lerp(-50, 50, 1)).toBe(50);
  });

  it("interpolates at t = 0.5", () => {
    expect(lerp(0, 100, 0.5)).toBe(50);
    expect(lerp(-100, 100, 0.5)).toBe(0);
  });

  it("interpolates at various t values", () => {
    expect(lerp(0, 100, 0.25)).toBe(25);
    expect(lerp(0, 100, 0.75)).toBe(75);
    expect(lerp(0, 100, 0.1)).toBeCloseTo(10);
  });

  it("extrapolates when t > 1", () => {
    expect(lerp(0, 100, 1.5)).toBe(150);
    expect(lerp(0, 100, 2)).toBe(200);
  });

  it("extrapolates when t < 0", () => {
    expect(lerp(0, 100, -0.5)).toBe(-50);
    expect(lerp(0, 100, -1)).toBe(-100);
  });

  it("handles equal start and end values", () => {
    expect(lerp(50, 50, 0)).toBe(50);
    expect(lerp(50, 50, 0.5)).toBe(50);
    expect(lerp(50, 50, 1)).toBe(50);
  });

  it("handles negative ranges", () => {
    expect(lerp(-100, -50, 0.5)).toBe(-75);
  });
});

describe("inverseLerp", () => {
  it("returns 0 when value equals start", () => {
    expect(inverseLerp(0, 100, 0)).toBe(0);
  });

  it("returns 1 when value equals end", () => {
    expect(inverseLerp(0, 100, 100)).toBe(1);
  });

  it("returns 0.5 for midpoint value", () => {
    expect(inverseLerp(0, 100, 50)).toBe(0.5);
  });

  it("returns values outside [0, 1] for extrapolated values", () => {
    expect(inverseLerp(0, 100, 150)).toBe(1.5);
    expect(inverseLerp(0, 100, -50)).toBe(-0.5);
  });

  it("throws RangeError when start equals end", () => {
    expect(() => inverseLerp(50, 50, 50)).toThrow(RangeError);
    expect(() => inverseLerp(50, 50, 50)).toThrow("division by zero");
  });

  it("handles negative ranges", () => {
    expect(inverseLerp(-100, -50, -75)).toBe(0.5);
  });

  it("is the inverse of lerp", () => {
    const a = 10;
    const b = 90;
    const t = 0.3;
    const value = lerp(a, b, t);
    expect(inverseLerp(a, b, value)).toBeCloseTo(t);
  });
});
