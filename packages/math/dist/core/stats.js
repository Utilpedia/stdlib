/**
 * Calculates the arithmetic mean (average) of a list of numbers.
 *
 * The arithmetic mean is the sum of all values divided by the count of values.
 *
 * @param values - An array of numbers to average.
 * @returns The arithmetic mean of the input values.
 *
 * @throws {RangeError} If the input array is empty.
 *
 * @example
 * ```ts
 * import { mean } from "@utilpedia/math/core";
 *
 * mean([1, 2, 3, 4, 5]);     // 3
 * mean([10, 20, 30]);        // 20
 * mean([2.5, 3.5, 4.0]);     // 3.333...
 * mean([42]);                // 42
 * ```
 *
 * @remarks
 * - Returns `NaN` if any input value is `NaN`.
 * - Handles `Infinity` values: `mean([Infinity, 1])` returns `Infinity`.
 * - Performance: O(n) where n is the array length.
 * - Precision: Uses standard IEEE 754 floating-point arithmetic.
 *   For very large arrays or values with extreme magnitudes,
 *   consider using compensated summation algorithms.
 *
 * @public
 */
export function mean(values) {
    if (values.length === 0) {
        throw new RangeError("Cannot compute mean of an empty array");
    }
    let sum = 0;
    for (const value of values) {
        sum += value;
    }
    return sum / values.length;
}
/**
 * Calculates the median of a list of numbers.
 *
 * The median is the middle value when the numbers are sorted.
 * For arrays with an even number of elements, returns the average
 * of the two middle values.
 *
 * @param values - An array of numbers to find the median of.
 * @returns The median value.
 *
 * @throws {RangeError} If the input array is empty.
 *
 * @example
 * ```ts
 * import { median } from "@utilpedia/math/core";
 *
 * median([1, 2, 3, 4, 5]);   // 3 (middle value)
 * median([1, 2, 3, 4]);      // 2.5 (average of 2 and 3)
 * median([5, 1, 3]);         // 3 (sorted: [1, 3, 5])
 * median([42]);              // 42
 * ```
 *
 * @remarks
 * - Does not modify the input array.
 * - Performance: O(n log n) due to sorting.
 * - For large datasets where performance is critical,
 *   consider using a selection algorithm (O(n) average case).
 *
 * @public
 */
export function median(values) {
    if (values.length === 0) {
        throw new RangeError("Cannot compute median of an empty array");
    }
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 0) {
        // Even length: average of two middle values
        return (sorted[mid - 1] + sorted[mid]) / 2;
    }
    // Odd length: middle value
    return sorted[mid];
}
/**
 * Calculates the sum of a list of numbers.
 *
 * @param values - An array of numbers to sum.
 * @returns The sum of all input values. Returns `0` for an empty array.
 *
 * @example
 * ```ts
 * import { sum } from "@utilpedia/math/core";
 *
 * sum([1, 2, 3, 4, 5]);  // 15
 * sum([10, -5, 3]);      // 8
 * sum([]);               // 0
 * sum([42]);             // 42
 * ```
 *
 * @remarks
 * - Returns `0` for an empty array (additive identity).
 * - Returns `NaN` if any input value is `NaN`.
 * - Performance: O(n) where n is the array length.
 * - Precision: Uses standard IEEE 754 floating-point arithmetic.
 *
 * @public
 */
export function sum(values) {
    let total = 0;
    for (const value of values) {
        total += value;
    }
    return total;
}
/**
 * Finds the minimum value in a list of numbers.
 *
 * @param values - An array of numbers.
 * @returns The smallest value in the array.
 *
 * @throws {RangeError} If the input array is empty.
 *
 * @example
 * ```ts
 * import { min } from "@utilpedia/math/core";
 *
 * min([3, 1, 4, 1, 5]);  // 1
 * min([-10, 0, 10]);     // -10
 * min([42]);             // 42
 * ```
 *
 * @remarks
 * - Unlike `Math.min()`, this function works with arrays of any size.
 * - Returns `NaN` if any value is `NaN`.
 * - Performance: O(n) where n is the array length.
 *
 * @public
 */
export function min(values) {
    if (values.length === 0) {
        throw new RangeError("Cannot compute min of an empty array");
    }
    let result = values[0];
    for (let i = 1; i < values.length; i++) {
        if (values[i] < result) {
            result = values[i];
        }
    }
    return result;
}
/**
 * Finds the maximum value in a list of numbers.
 *
 * @param values - An array of numbers.
 * @returns The largest value in the array.
 *
 * @throws {RangeError} If the input array is empty.
 *
 * @example
 * ```ts
 * import { max } from "@utilpedia/math/core";
 *
 * max([3, 1, 4, 1, 5]);  // 5
 * max([-10, 0, 10]);     // 10
 * max([42]);             // 42
 * ```
 *
 * @remarks
 * - Unlike `Math.max()`, this function works with arrays of any size.
 * - Returns `NaN` if any value is `NaN`.
 * - Performance: O(n) where n is the array length.
 *
 * @public
 */
export function max(values) {
    if (values.length === 0) {
        throw new RangeError("Cannot compute max of an empty array");
    }
    let result = values[0];
    for (let i = 1; i < values.length; i++) {
        if (values[i] > result) {
            result = values[i];
        }
    }
    return result;
}
//# sourceMappingURL=stats.js.map