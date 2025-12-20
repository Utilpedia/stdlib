/**
 * Calculate simple interest with a period-by-period schedule.
 *
 * Simple interest is calculated using the formula: I = P × r × t
 * where I is interest, P is principal, r is rate per period, and t is number of periods.
 *
 * This function is **unit-agnostic** - the caller decides what a "period" means
 * (years, months, days, etc.) and passes the appropriate rate per period.
 *
 * @param principal - The initial amount (must be > 0)
 * @param ratePerPeriod - The interest rate per period as a decimal (e.g., 0.05 for 5%)
 * @param periods - The number of periods (must be >= 0, integer)
 * @returns The total interest, final balance, and period-by-period schedule
 *
 * @throws {RangeError} If principal is not positive
 * @throws {RangeError} If ratePerPeriod is negative
 * @throws {RangeError} If periods is negative or not an integer
 *
 * @example
 * ```ts
 * import { simpleInterest } from "@utilpedia/math/core";
 *
 * // $1000 at 5% annual rate for 10 years
 * const annual = simpleInterest(1000, 0.05, 10);
 * console.log(annual.interest);      // 500
 * console.log(annual.finalBalance);  // 1500
 * console.log(annual.schedule.length); // 11 (periods 0-10)
 *
 * // $1000 at 5% APR for 60 months (rate per month = 0.05/12)
 * const monthly = simpleInterest(1000, 0.05 / 12, 60);
 * console.log(monthly.interest);     // 250
 * console.log(monthly.finalBalance); // 1250
 * ```
 *
 * @public
 */
export function simpleInterest(principal, ratePerPeriod, periods) {
    if (principal <= 0) {
        throw new RangeError(`Principal must be positive, got ${principal}`);
    }
    if (ratePerPeriod < 0) {
        throw new RangeError(`Rate per period cannot be negative, got ${ratePerPeriod}`);
    }
    if (periods < 0 || !Number.isInteger(periods)) {
        throw new RangeError(`Periods must be a non-negative integer, got ${periods}`);
    }
    const interest = principal * ratePerPeriod * periods;
    const finalBalance = principal + interest;
    const schedule = [];
    for (let period = 0; period <= periods; period++) {
        const interestToDate = principal * ratePerPeriod * period;
        schedule.push({
            period,
            balance: principal + interestToDate,
            interestToDate,
        });
    }
    return { interest, finalBalance, schedule };
}
//# sourceMappingURL=interest.js.map