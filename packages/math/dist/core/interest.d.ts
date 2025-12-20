/**
 * Result of a simple interest calculation.
 */
export interface SimpleInterestResult {
    /** The total interest earned over the period */
    interest: number;
    /** The final balance (principal + interest) */
    finalBalance: number;
}
/**
 * Result of a simple interest calculation with yearly breakdown.
 */
export interface SimpleInterestSchedule extends SimpleInterestResult {
    /** Year-by-year breakdown of balance and cumulative interest */
    schedule: Array<{
        year: number;
        balance: number;
        interestToDate: number;
    }>;
}
/**
 * Calculate simple interest.
 *
 * Simple interest is calculated using the formula: I = P × r × t
 * where I is interest, P is principal, r is rate, and t is time.
 *
 * @param principal - The initial amount (must be > 0)
 * @param annualRate - The annual interest rate as a decimal (e.g., 0.05 for 5%)
 * @param years - The time period in years (must be >= 0)
 * @returns The interest earned and final balance
 *
 * @throws {RangeError} If principal is not positive
 * @throws {RangeError} If annualRate is negative
 * @throws {RangeError} If years is negative
 *
 * @example
 * ```ts
 * import { simpleInterest } from "@utilpedia/math/core";
 *
 * // $1000 at 5% for 10 years
 * const result = simpleInterest(1000, 0.05, 10);
 * console.log(result.interest);      // 500
 * console.log(result.finalBalance);  // 1500
 * ```
 *
 * @public
 */
export declare function simpleInterest(principal: number, annualRate: number, years: number): SimpleInterestResult;
/**
 * Calculate simple interest with a year-by-year schedule.
 *
 * Returns the same result as {@link simpleInterest} plus a detailed
 * schedule showing the balance at the end of each year.
 *
 * @param principal - The initial amount (must be > 0)
 * @param annualRate - The annual interest rate as a decimal (e.g., 0.05 for 5%)
 * @param years - The time period in years (must be >= 1, integer)
 * @returns The interest, final balance, and yearly schedule
 *
 * @throws {RangeError} If principal is not positive
 * @throws {RangeError} If annualRate is negative
 * @throws {RangeError} If years is not a positive integer
 *
 * @example
 * ```ts
 * import { simpleInterestSchedule } from "@utilpedia/math/core";
 *
 * // $1000 at 5% for 3 years
 * const result = simpleInterestSchedule(1000, 0.05, 3);
 * console.log(result.schedule);
 * // [
 * //   { year: 0, balance: 1000, interestToDate: 0 },
 * //   { year: 1, balance: 1050, interestToDate: 50 },
 * //   { year: 2, balance: 1100, interestToDate: 100 },
 * //   { year: 3, balance: 1150, interestToDate: 150 },
 * // ]
 * ```
 *
 * @public
 */
export declare function simpleInterestSchedule(principal: number, annualRate: number, years: number): SimpleInterestSchedule;
//# sourceMappingURL=interest.d.ts.map