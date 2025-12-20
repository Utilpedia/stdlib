import { describe, it, expect } from "vitest";
import { simpleInterest, simpleInterestSchedule } from "../../src/core/interest";

describe("simpleInterest", () => {
  it("calculates interest correctly for typical values", () => {
    // $1000 at 5% for 10 years = $500 interest
    const result = simpleInterest(1000, 0.05, 10);
    expect(result.interest).toBe(500);
    expect(result.finalBalance).toBe(1500);
  });

  it("returns zero interest for zero rate", () => {
    const result = simpleInterest(1000, 0, 10);
    expect(result.interest).toBe(0);
    expect(result.finalBalance).toBe(1000);
  });

  it("returns zero interest for zero years", () => {
    const result = simpleInterest(1000, 0.05, 0);
    expect(result.interest).toBe(0);
    expect(result.finalBalance).toBe(1000);
  });

  it("handles decimal rates correctly", () => {
    // $5000 at 3.5% for 2 years = $350 interest
    const result = simpleInterest(5000, 0.035, 2);
    expect(result.interest).toBeCloseTo(350);
    expect(result.finalBalance).toBeCloseTo(5350);
  });

  it("throws for non-positive principal", () => {
    expect(() => simpleInterest(0, 0.05, 10)).toThrow(RangeError);
    expect(() => simpleInterest(-100, 0.05, 10)).toThrow(RangeError);
  });

  it("throws for negative rate", () => {
    expect(() => simpleInterest(1000, -0.05, 10)).toThrow(RangeError);
  });

  it("throws for negative years", () => {
    expect(() => simpleInterest(1000, 0.05, -5)).toThrow(RangeError);
  });
});

describe("simpleInterestSchedule", () => {
  it("generates correct schedule for 3 years", () => {
    const result = simpleInterestSchedule(1000, 0.05, 3);

    expect(result.interest).toBe(150);
    expect(result.finalBalance).toBe(1150);
    expect(result.schedule).toHaveLength(4); // Years 0-3

    expect(result.schedule[0]).toEqual({
      year: 0,
      balance: 1000,
      interestToDate: 0,
    });
    expect(result.schedule[1]).toEqual({
      year: 1,
      balance: 1050,
      interestToDate: 50,
    });
    expect(result.schedule[2]).toEqual({
      year: 2,
      balance: 1100,
      interestToDate: 100,
    });
    expect(result.schedule[3]).toEqual({
      year: 3,
      balance: 1150,
      interestToDate: 150,
    });
  });

  it("throws for non-integer years", () => {
    expect(() => simpleInterestSchedule(1000, 0.05, 2.5)).toThrow(RangeError);
  });

  it("throws for zero years", () => {
    expect(() => simpleInterestSchedule(1000, 0.05, 0)).toThrow(RangeError);
  });
});

