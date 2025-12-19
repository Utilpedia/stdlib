import { randomInt as cryptoRandomInt } from "node:crypto";

/**
 * Generates a cryptographically secure random integer.
 *
 * Uses Node.js's `crypto.randomInt()` for cryptographic security,
 * making it suitable for security-sensitive applications like
 * generating tokens, shuffling for games, or sampling.
 *
 * @param min - The minimum value (inclusive).
 * @param max - The maximum value (inclusive).
 * @returns A cryptographically secure random integer in `[min, max]`.
 *
 * @throws {RangeError} If `min` is greater than `max`.
 * @throws {RangeError} If the range exceeds `2^48 - 1` (crypto limitation).
 *
 * @example
 * ```ts
 * import { randomInt } from "@utilpedia/math/node";
 *
 * // Roll a six-sided die
 * const roll = randomInt(1, 6);
 *
 * // Generate a random port number
 * const port = randomInt(1024, 65535);
 *
 * // Random index for an array
 * const index = randomInt(0, array.length - 1);
 * ```
 *
 * @remarks
 * - **Security**: Uses `node:crypto`, suitable for cryptographic purposes.
 * - **Range**: Both `min` and `max` are inclusive.
 * - **Distribution**: Uniform distribution across the range.
 * - **Performance**: Slightly slower than `Math.random()` due to
 *   cryptographic entropy generation.
 *
 * @see {@link https://nodejs.org/api/crypto.html#cryptorandomintmin-max-callback | Node.js crypto.randomInt}
 *
 * @public
 */
export function randomInt(min: number, max: number): number {
  if (min > max) {
    throw new RangeError(
      `Invalid range: min (${min}) cannot be greater than max (${max})`
    );
  }

  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    throw new TypeError("min and max must be integers");
  }

  // crypto.randomInt's max is exclusive, so we add 1
  return cryptoRandomInt(min, max + 1);
}

/**
 * Generates an array of cryptographically secure random bytes.
 *
 * Useful for generating tokens, salts, initialization vectors,
 * or any other cryptographic material.
 *
 * @param length - The number of random bytes to generate.
 * @returns A `Uint8Array` containing `length` random bytes.
 *
 * @throws {RangeError} If `length` is negative.
 *
 * @example
 * ```ts
 * import { randomBytes } from "@utilpedia/math/node";
 *
 * // Generate a 32-byte (256-bit) key
 * const key = randomBytes(32);
 *
 * // Generate a 16-byte (128-bit) IV
 * const iv = randomBytes(16);
 *
 * // Convert to hex string
 * const token = Buffer.from(randomBytes(16)).toString("hex");
 * ```
 *
 * @remarks
 * - **Security**: Uses `node:crypto` for cryptographic randomness.
 * - **Performance**: Suitable for generating moderate amounts of data.
 *   For very large amounts, consider streaming approaches.
 *
 * @public
 */
export function randomBytes(length: number): Uint8Array {
  if (length < 0) {
    throw new RangeError(`Length must be non-negative, got ${length}`);
  }

  if (!Number.isInteger(length)) {
    throw new TypeError("length must be an integer");
  }

  const { randomBytes: cryptoRandomBytes } = require("node:crypto") as {
    randomBytes: (size: number) => Buffer;
  };
  return new Uint8Array(cryptoRandomBytes(length));
}
