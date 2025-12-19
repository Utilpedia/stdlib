/**
 * Converts degrees to radians.
 *
 * This is particularly useful for Canvas 2D and WebGL APIs, which expect
 * angles in radians. Human-readable angles are typically expressed in degrees,
 * so this utility bridges the gap.
 *
 * @param degrees - The angle in degrees.
 * @returns The angle in radians.
 *
 * @example
 * ```ts
 * import { degToRad } from "@utilpedia/math/core";
 *
 * // Common angles
 * degToRad(0);    // 0
 * degToRad(90);   // Math.PI / 2 (≈1.5708)
 * degToRad(180);  // Math.PI (≈3.1416)
 * degToRad(360);  // Math.PI * 2 (≈6.2832)
 *
 * // Usage with Canvas
 * ctx.rotate(degToRad(45));
 * ctx.arc(x, y, radius, degToRad(0), degToRad(90));
 * ```
 *
 * @remarks
 * - Formula: `degrees * (π / 180)`
 * - Precision: Uses `Math.PI`, which is accurate to ~15 decimal places.
 * - Performance: O(1) time complexity.
 *
 * @see {@link radToDeg} for the inverse operation.
 *
 * @public
 */
export function degToRad(degrees) {
    return degrees * (Math.PI / 180);
}
/**
 * Converts radians to degrees.
 *
 * Useful for displaying or logging angles in human-readable format
 * when working with APIs that return angles in radians.
 *
 * @param radians - The angle in radians.
 * @returns The angle in degrees.
 *
 * @example
 * ```ts
 * import { radToDeg } from "@utilpedia/math/core";
 *
 * // Common angles
 * radToDeg(0);              // 0
 * radToDeg(Math.PI / 2);    // 90
 * radToDeg(Math.PI);        // 180
 * radToDeg(Math.PI * 2);    // 360
 *
 * // Converting rotation angles for display
 * const rotationDegrees = radToDeg(rotationRadians);
 * console.log(`Rotated ${rotationDegrees}°`);
 * ```
 *
 * @remarks
 * - Formula: `radians * (180 / π)`
 * - Precision: Uses `Math.PI`, which is accurate to ~15 decimal places.
 * - Performance: O(1) time complexity.
 *
 * @see {@link degToRad} for the inverse operation.
 *
 * @public
 */
export function radToDeg(radians) {
    return radians * (180 / Math.PI);
}
/**
 * Normalizes an angle to the range `[0, 360)` degrees.
 *
 * Useful for ensuring angles are always positive and within a single rotation,
 * regardless of how many full rotations have been applied.
 *
 * @param degrees - The angle in degrees (can be negative or > 360).
 * @returns The normalized angle in the range `[0, 360)`.
 *
 * @example
 * ```ts
 * import { normalizeAngle } from "@utilpedia/math/core";
 *
 * normalizeAngle(0);     // 0
 * normalizeAngle(90);    // 90
 * normalizeAngle(360);   // 0
 * normalizeAngle(450);   // 90
 * normalizeAngle(-90);   // 270
 * normalizeAngle(-360);  // 0
 * normalizeAngle(720);   // 0
 * ```
 *
 * @remarks
 * - Always returns a value in `[0, 360)`.
 * - Handles negative angles correctly.
 * - Performance: O(1) time complexity.
 *
 * @public
 */
export function normalizeAngle(degrees) {
    const result = degrees % 360;
    // Handle -0 case: convert to +0
    if (result === 0)
        return 0;
    return result < 0 ? result + 360 : result;
}
//# sourceMappingURL=angles.js.map