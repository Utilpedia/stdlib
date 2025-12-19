/**
 * @packageDocumentation
 *
 * Browser entrypoint for `@utilpedia/math`.
 *
 * This module contains math utilities designed for **browser environments**.
 * These utilities may use DOM APIs or Web platform features.
 *
 * All exports from the core entrypoint are also available here.
 *
 * @example
 * ```ts
 * import { clamp, lerp, degToRad } from "@utilpedia/math/browser";
 *
 * // All core utilities are available
 * const value = clamp(x, 0, 100);
 *
 * // Plus any browser-specific utilities (none currently)
 * ```
 *
 * @remarks
 * For isomorphic utilities, use `@utilpedia/math/core`.
 * For Node.js-specific utilities, use `@utilpedia/math/node`.
 */
// Re-export all core utilities (includes angles, stats, etc.)
export * from "../core/index.js";
// Browser-specific exports would go here
// (Currently none )
//# sourceMappingURL=index.js.map