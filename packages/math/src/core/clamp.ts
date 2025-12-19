/**
 * Clamps a number between a minimum and maximum value.
 *
 * Returns the input value constrained to the inclusive range `[min, max]`.
 * If the value is less than `min`, returns `min`.
 * If the value is greater than `max`, returns `max`.
 * Otherwise, returns the value unchanged.
 *
 * @param value - The input value to clamp.
 * @param min - Lower bound (inclusive).
 * @param max - Upper bound (inclusive).
 * @returns The clamped value, guaranteed to be within `[min, max]`.
 *
 * @throws {RangeError} If `min` is greater than `max`.
 *
 * @example
 * ```ts
 * import { clamp } from "@utilpedia/math/core";
 *
 * clamp(15, 0, 10);  // 10
 * clamp(-5, 0, 10);  // 0
 * clamp(5, 0, 10);   // 5
 * clamp(0.5, 0, 1);  // 0.5
 * ```
 *
 * @remarks
 * - Handles `NaN` inputs: if `value` is `NaN`, returns `NaN`.
 * - Handles infinity: `Infinity` clamps to `max`, `-Infinity` clamps to `min`.
 * - Performance: O(1) time complexity.
 *
 * @public
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError(
      `Invalid clamp range: min (${min}) cannot be greater than max (${max})`
    );
  }
  return Math.min(max, Math.max(min, value));
}
