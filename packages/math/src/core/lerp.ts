/**
 * Performs linear interpolation between two values.
 *
 * Calculates the value at position `t` along the line from `a` to `b`.
 * When `t = 0`, returns `a`. When `t = 1`, returns `b`.
 * Values of `t` outside `[0, 1]` extrapolate beyond the range.
 *
 * @param a - The start value (returned when `t = 0`).
 * @param b - The end value (returned when `t = 1`).
 * @param t - The interpolation factor, typically in the range `[0, 1]`.
 * @returns The interpolated value: `a + (b - a) * t`.
 *
 * @example
 * ```ts
 * import { lerp } from "@utilpedia/math/core";
 *
 * lerp(0, 100, 0);    // 0
 * lerp(0, 100, 1);    // 100
 * lerp(0, 100, 0.5);  // 50
 * lerp(0, 100, 0.25); // 25
 *
 * // Extrapolation (t outside [0, 1])
 * lerp(0, 100, 1.5);  // 150
 * lerp(0, 100, -0.5); // -50
 * ```
 *
 * @remarks
 * - Formula: `a + (b - a) * t`
 * - For clamped interpolation, combine with {@link clamp}: `lerp(a, b, clamp(t, 0, 1))`
 * - Handles edge cases: if `a === b`, returns `a` regardless of `t`.
 * - Performance: O(1) time complexity.
 *
 * @see {@link inverseLerp} for the inverse operation.
 *
 * @public
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Calculates the inverse linear interpolation factor.
 *
 * Given a value between `a` and `b`, returns the interpolation factor `t`
 * that would produce that value via {@link lerp}.
 *
 * @param a - The start value of the range.
 * @param b - The end value of the range.
 * @param value - The value to find the interpolation factor for.
 * @returns The interpolation factor `t` such that `lerp(a, b, t) === value`.
 *
 * @throws {RangeError} If `a === b` (division by zero).
 *
 * @example
 * ```ts
 * import { inverseLerp } from "@utilpedia/math/core";
 *
 * inverseLerp(0, 100, 0);   // 0
 * inverseLerp(0, 100, 100); // 1
 * inverseLerp(0, 100, 50);  // 0.5
 * inverseLerp(0, 100, 25);  // 0.25
 *
 * // Values outside range return t outside [0, 1]
 * inverseLerp(0, 100, 150); // 1.5
 * ```
 *
 * @remarks
 * - Formula: `(value - a) / (b - a)`
 * - Useful for normalizing values to a `[0, 1]` range.
 * - Performance: O(1) time complexity.
 *
 * @see {@link lerp} for the forward operation.
 *
 * @public
 */
export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) {
    throw new RangeError(
      `Cannot compute inverseLerp when a === b (${a}): division by zero`
    );
  }
  return (value - a) / (b - a);
}
