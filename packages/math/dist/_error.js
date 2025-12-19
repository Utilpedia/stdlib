"use strict";
/**
 * @packageDocumentation
 *
 * This is an error entrypoint. Do not import from `@utilpedia/math` directly.
 *
 * Instead, use one of the explicit environment entrypoints:
 *
 * - `@utilpedia/math/core` - Isomorphic utilities (no DOM, no Node builtins)
 * - `@utilpedia/math/browser` - Browser-only utilities (DOM/Web APIs)
 * - `@utilpedia/math/node` - Node-only utilities (fs/path/crypto)
 *
 * @example
 * ```ts
 * // Correct usage:
 * import { clamp, lerp } from "@utilpedia/math/core";
 *
 * // For browser-specific utilities:
 * import { degToRad } from "@utilpedia/math/browser";
 *
 * // For Node-specific utilities:
 * import { randomInt } from "@utilpedia/math/node";
 * ```
 */
throw new Error(`Do not import from "@utilpedia/math" directly. ` +
    `Use "@utilpedia/math/core", "@utilpedia/math/browser", or "@utilpedia/math/node" instead.`);
//# sourceMappingURL=_error.js.map