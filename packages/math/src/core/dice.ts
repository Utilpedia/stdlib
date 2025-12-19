/**
 * Rolls one or more dice and returns the total.
 *
 * @param sides - Number of sides on each die (e.g., 6 for a d6).
 * @returns A random integer from 1 to `sides`.
 *
 * @example
 * ```ts
 * import { dice } from "@utilpedia/math/core";
 *
 * dice(6);   // Roll a d6: 1-6
 * dice(20);  // Roll a d20: 1-20
 * ```
 *
 * @public
 */
export function dice(sides: number): number;

/**
 * Rolls multiple dice and returns the total.
 *
 * @param sides - Number of sides on each die.
 * @param count - Number of dice to roll.
 * @returns The sum of all dice rolls.
 *
 * @example
 * ```ts
 * import { dice } from "@utilpedia/math/core";
 *
 * dice(6, 3);   // Roll 3d6: 3-18
 * dice(8, 2);   // Roll 2d8: 2-16
 * ```
 *
 * @public
 */
export function dice(sides: number, count: number): number;

/**
 * Rolls multiple dice and returns the total.
 *
 * @param sides - Number of sides on each die.
 * @param count - Number of dice to roll.
 * @param mode - Return mode: 'total' for sum.
 * @returns The sum of all dice rolls.
 *
 * @example
 * ```ts
 * import { dice } from "@utilpedia/math/core";
 *
 * dice(6, 3, 'total');  // Roll 3d6, get sum: 11
 * ```
 *
 * @public
 */
export function dice(sides: number, count: number, mode: "total"): number;

/**
 * Rolls multiple dice and returns each individual roll.
 *
 * @param sides - Number of sides on each die.
 * @param count - Number of dice to roll.
 * @param mode - Return mode: 'rolls' for individual results.
 * @returns An array of individual die results.
 *
 * @example
 * ```ts
 * import { dice } from "@utilpedia/math/core";
 *
 * dice(6, 3, 'rolls');  // Roll 3d6, get each: [3, 5, 2]
 * dice(20, 2, 'rolls'); // Roll 2d20: [14, 7]
 * ```
 *
 * @public
 */
export function dice(sides: number, count: number, mode: "rolls"): number[];

/**
 * Rolls dice with configurable count and output mode.
 *
 * A versatile dice-rolling function for games, simulations, and random sampling.
 * Uses `Math.random()` internally—suitable for games but not cryptographic purposes.
 *
 * @param sides - Number of sides on each die (must be >= 1).
 * @param count - Number of dice to roll (default: 1, must be >= 1).
 * @param mode - Output mode: 'total' returns sum, 'rolls' returns array (default: 'total').
 * @returns The total sum, or an array of individual rolls if mode is 'rolls'.
 *
 * @throws {RangeError} If `sides` is less than 1.
 * @throws {RangeError} If `count` is less than 1.
 *
 * @example
 * ```ts
 * import { dice } from "@utilpedia/math/core";
 *
 * // Single die
 * dice(6);                 // 1-6
 * dice(20);                // 1-20
 *
 * // Multiple dice, total
 * dice(6, 3);              // 3d6 → 3-18
 * dice(6, 3, 'total');     // same as above
 *
 * // Multiple dice, individual rolls
 * dice(6, 3, 'rolls');     // [4, 2, 6]
 * dice(6, 4, 'rolls');     // [1, 3, 5, 2]
 * ```
 *
 * @remarks
 * - Uses `Math.random()`, which is sufficient for games but not
 *   cryptographically secure. For secure randomness, use `randomInt`
 *   from `@utilpedia/math/node`.
 * - Dice are 1-indexed (results range from 1 to `sides`, inclusive).
 * - Performance: O(count) for generating rolls.
 *
 * @public
 */
export function dice(
  sides: number,
  count: number = 1,
  mode: "total" | "rolls" = "total"
): number | number[] {
  if (sides < 1) {
    throw new RangeError(`Dice must have at least 1 side, got ${sides}`);
  }
  if (count < 1) {
    throw new RangeError(`Must roll at least 1 die, got ${count}`);
  }
  if (!Number.isInteger(sides)) {
    throw new RangeError(`Sides must be an integer, got ${sides}`);
  }
  if (!Number.isInteger(count)) {
    throw new RangeError(`Count must be an integer, got ${count}`);
  }

  const rolls: number[] = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    total += roll;
    rolls.push(roll);
  }

  if (mode === "rolls") {
    return rolls;
  }
  return total;
}

