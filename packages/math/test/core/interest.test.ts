import { describe, it, expect } from "vitest";
import { simpleInterest } from "../../src/core/interest";

describe("simpleInterest", () => {
  describe("basic calculations", () => {
    it("calculates interest for annual periods", () => {
      // $1000 at 5% for 10 years = $500 interest
      const result = simpleInterest(1000, 0.05, 10);
      expect(result.interest).toBeCloseTo(500);
      expect(result.finalBalance).toBeCloseTo(1500);
    });

    it("calculates interest for monthly periods", () => {
      // $1000 at 5% APR for 60 months
      // Monthly rate = 0.05/12, total interest = 1000 * (0.05/12) * 60 = 250
      const result = simpleInterest(1000, 0.05 / 12, 60);
      expect(result.interest).toBeCloseTo(250);
      expect(result.finalBalance).toBeCloseTo(1250);
    });

    it("handles zero periods", () => {
      const result = simpleInterest(1000, 0.05, 0);
      expect(result.interest).toBe(0);
      expect(result.finalBalance).toBe(1000);
      expect(result.schedule).toHaveLength(1);
      expect(result.schedule[0]).toEqual({
        period: 0,
        balance: 1000,
        interestToDate: 0,
      });
    });

    it("handles zero rate", () => {
      const result = simpleInterest(1000, 0, 10);
      expect(result.interest).toBe(0);
      expect(result.finalBalance).toBe(1000);
    });

    it("handles large numbers", () => {
      const result = simpleInterest(1_000_000, 0.1, 100);
      expect(result.interest).toBeCloseTo(10_000_000);
      expect(result.finalBalance).toBeCloseTo(11_000_000);
    });

    it("handles small rates", () => {
      // $5000 at 0.5% for 12 months
      const result = simpleInterest(5000, 0.005, 12);
      expect(result.interest).toBeCloseTo(300);
      expect(result.finalBalance).toBeCloseTo(5300);
    });
  });

  describe("schedule generation", () => {
    it("generates correct schedule length", () => {
      const result = simpleInterest(1000, 0.05, 5);
      // Schedule includes period 0 through period 5 = 6 entries
      expect(result.schedule).toHaveLength(6);
    });

    it("generates correct schedule entries", () => {
      const result = simpleInterest(100, 0.1, 3);

      expect(result.schedule[0]).toEqual({
        period: 0,
        balance: 100,
        interestToDate: 0,
      });

      expect(result.schedule[1]).toEqual({
        period: 1,
        balance: 110,
        interestToDate: 10,
      });

      expect(result.schedule[2]).toEqual({
        period: 2,
        balance: 120,
        interestToDate: 20,
      });

      expect(result.schedule[3]).toEqual({
        period: 3,
        balance: 130,
        interestToDate: 30,
      });
    });

    it("schedule final entry matches result", () => {
      const result = simpleInterest(1000, 0.05, 10);
      const lastEntry = result.schedule.at(-1);

      expect(lastEntry).toBeDefined();
      expect(lastEntry!.balance).toBeCloseTo(result.finalBalance);
      expect(lastEntry!.interestToDate).toBeCloseTo(result.interest);
    });
  });

  describe("input validation", () => {
    it("throws for zero principal", () => {
      expect(() => simpleInterest(0, 0.05, 10)).toThrow(RangeError);
      expect(() => simpleInterest(0, 0.05, 10)).toThrow("Principal must be positive");
    });

    it("throws for negative principal", () => {
      expect(() => simpleInterest(-100, 0.05, 10)).toThrow(RangeError);
      expect(() => simpleInterest(-100, 0.05, 10)).toThrow("Principal must be positive");
    });

    it("throws for negative rate", () => {
      expect(() => simpleInterest(1000, -0.05, 10)).toThrow(RangeError);
      expect(() => simpleInterest(1000, -0.05, 10)).toThrow("Rate per period cannot be negative");
    });

    it("throws for negative periods", () => {
      expect(() => simpleInterest(1000, 0.05, -5)).toThrow(RangeError);
      expect(() => simpleInterest(1000, 0.05, -5)).toThrow("Periods must be a non-negative integer");
    });

    it("throws for non-integer periods", () => {
      expect(() => simpleInterest(1000, 0.05, 5.5)).toThrow(RangeError);
      expect(() => simpleInterest(1000, 0.05, 5.5)).toThrow("Periods must be a non-negative integer");
    });
  });
});
