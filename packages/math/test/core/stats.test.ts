import { describe, it, expect } from "vitest";
import { mean, median, sum, min, max } from "../../src/core/stats.js";

describe("mean", () => {
  it("calculates mean of positive numbers", () => {
    expect(mean([1, 2, 3, 4, 5])).toBe(3);
    expect(mean([10, 20, 30])).toBe(20);
  });

  it("calculates mean of a single value", () => {
    expect(mean([42])).toBe(42);
  });

  it("calculates mean of floating point numbers", () => {
    expect(mean([2.5, 3.5, 4.0])).toBeCloseTo(3.333, 2);
  });

  it("calculates mean with negative numbers", () => {
    expect(mean([-10, 0, 10])).toBe(0);
  });

  it("throws RangeError for empty array", () => {
    expect(() => mean([])).toThrow(RangeError);
    expect(() => mean([])).toThrow("empty array");
  });

  it("returns NaN if any value is NaN", () => {
    expect(mean([1, NaN, 3])).toBeNaN();
  });
});

describe("median", () => {
  it("returns middle value for odd-length arrays", () => {
    expect(median([1, 2, 3, 4, 5])).toBe(3);
    expect(median([5, 1, 3])).toBe(3);
  });

  it("returns average of middle values for even-length arrays", () => {
    expect(median([1, 2, 3, 4])).toBe(2.5);
    expect(median([1, 2])).toBe(1.5);
  });

  it("returns the value for single-element arrays", () => {
    expect(median([42])).toBe(42);
  });

  it("handles unsorted arrays", () => {
    expect(median([5, 1, 9, 3, 7])).toBe(5);
  });

  it("does not modify the original array", () => {
    const original = [5, 1, 3];
    median(original);
    expect(original).toEqual([5, 1, 3]);
  });

  it("throws RangeError for empty array", () => {
    expect(() => median([])).toThrow(RangeError);
    expect(() => median([])).toThrow("empty array");
  });
});

describe("sum", () => {
  it("sums positive numbers", () => {
    expect(sum([1, 2, 3, 4, 5])).toBe(15);
  });

  it("returns 0 for empty array", () => {
    expect(sum([])).toBe(0);
  });

  it("handles negative numbers", () => {
    expect(sum([10, -5, 3])).toBe(8);
  });

  it("handles single value", () => {
    expect(sum([42])).toBe(42);
  });

  it("returns NaN if any value is NaN", () => {
    expect(sum([1, NaN, 3])).toBeNaN();
  });
});

describe("min", () => {
  it("finds minimum value", () => {
    expect(min([3, 1, 4, 1, 5])).toBe(1);
    expect(min([-10, 0, 10])).toBe(-10);
  });

  it("returns the value for single-element arrays", () => {
    expect(min([42])).toBe(42);
  });

  it("throws RangeError for empty array", () => {
    expect(() => min([])).toThrow(RangeError);
    expect(() => min([])).toThrow("empty array");
  });
});

describe("max", () => {
  it("finds maximum value", () => {
    expect(max([3, 1, 4, 1, 5])).toBe(5);
    expect(max([-10, 0, 10])).toBe(10);
  });

  it("returns the value for single-element arrays", () => {
    expect(max([42])).toBe(42);
  });

  it("throws RangeError for empty array", () => {
    expect(() => max([])).toThrow(RangeError);
    expect(() => max([])).toThrow("empty array");
  });
});
