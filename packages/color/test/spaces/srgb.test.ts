import { describe, it, expect } from "vitest";
import { srgb, srgbToLinear, linearToSrgb } from "../../src/spaces/srgb.js";

describe("sRGB color space", () => {
  describe("transfer functions", () => {
    it("converts 0 correctly", () => {
      expect(srgbToLinear(0)).toBe(0);
      expect(linearToSrgb(0)).toBe(0);
    });

    it("converts 1 correctly", () => {
      expect(srgbToLinear(1)).toBeCloseTo(1, 5);
      expect(linearToSrgb(1)).toBeCloseTo(1, 5);
    });

    it("roundtrip preserves value", () => {
      const values = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1];
      for (const v of values) {
        expect(linearToSrgb(srgbToLinear(v))).toBeCloseTo(v, 5);
      }
    });

    it("uses linear segment for low values", () => {
      // Values <= 0.04045 should use linear formula
      const lowValue = 0.03;
      const linear = srgbToLinear(lowValue);
      expect(linear).toBeCloseTo(lowValue / 12.92, 5);
    });

    it("uses power curve for high values", () => {
      // Values > 0.04045 should use power curve
      const highValue = 0.5;
      const linear = srgbToLinear(highValue);
      const expected = Math.pow((highValue + 0.055) / 1.055, 2.4);
      expect(linear).toBeCloseTo(expected, 5);
    });
  });

  describe("color space definition", () => {
    it("has correct name", () => {
      expect(srgb.name).toBe("sRGB");
    });

    it("uses D65 white point", () => {
      expect(srgb.whitePoint).toBe("D65");
    });

    it("has valid toXyz matrix", () => {
      expect(srgb.toXyz).toHaveLength(3);
      expect(srgb.toXyz[0]).toHaveLength(3);
    });

    it("has valid fromXyz matrix", () => {
      expect(srgb.fromXyz).toHaveLength(3);
      expect(srgb.fromXyz[0]).toHaveLength(3);
    });
  });
});

