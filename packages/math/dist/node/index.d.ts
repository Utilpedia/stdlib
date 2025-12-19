/**
 * @packageDocumentation
 *
 * Node.js entrypoint for `@utilpedia/math`.
 *
 * This module contains math utilities designed for **Node.js environments**.
 * These utilities use Node.js built-in modules like `crypto`, `fs`, or `path`.
 *
 * All exports from the core entrypoint are also available here.
 *
 * @example
 * ```ts
 * import { randomInt, randomBytes } from "@utilpedia/math/node";
 *
 * // Generate a cryptographically secure random integer
 * const diceRoll = randomInt(1, 6);
 *
 * // Generate random bytes for cryptographic operations
 * const key = randomBytes(32);
 * ```
 *
 * @remarks
 * For isomorphic utilities, use `@utilpedia/math/core`.
 * For browser-specific utilities, use `@utilpedia/math/browser`.
 */
export * from "../core/index.js";
export { randomInt, randomBytes } from "./randomInt.js";
//# sourceMappingURL=index.d.ts.map