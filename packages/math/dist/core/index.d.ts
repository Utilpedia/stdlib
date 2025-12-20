/**
 * @packageDocumentation
 *
 * Core entrypoint for `@utilpedia/math`.
 *
 * This module contains **isomorphic** math utilities that work in any
 * JavaScript environment (browser, Node.js, Bun, Deno, etc.).
 *
 * These utilities do not use any DOM APIs or Node.js built-ins,
 * making them safe to use anywhere.
 *
 * @example
 * ```ts
 * import { clamp, lerp, mean } from "@utilpedia/math/core";
 *
 * // Clamp a value to a range
 * const health = clamp(damage, 0, 100);
 *
 * // Linear interpolation for animations
 * const position = lerp(startX, endX, progress);
 *
 * // Statistical calculations
 * const average = mean([10, 20, 30, 40, 50]);
 * ```
 *
 * @remarks
 * For browser-specific utilities (Canvas, Web APIs), use `@utilpedia/math/browser`.
 * For Node.js-specific utilities (crypto, fs), use `@utilpedia/math/node`.
 */
export { clamp } from "./clamp.js";
export { lerp, inverseLerp } from "./lerp.js";
export { mean, median, sum, min, max } from "./stats.js";
export { degToRad, radToDeg, normalizeAngle } from "./angles.js";
export { dice } from "./dice.js";
export { simpleInterest, simpleInterestSchedule, type SimpleInterestResult, type SimpleInterestSchedule, } from "./interest.js";
//# sourceMappingURL=index.d.ts.map