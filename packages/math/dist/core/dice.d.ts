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
export declare function dice(sides: number): number;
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
export declare function dice(sides: number, count: number): number;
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
export declare function dice(sides: number, count: number, mode: "total"): number;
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
export declare function dice(sides: number, count: number, mode: "rolls"): number[];
//# sourceMappingURL=dice.d.ts.map