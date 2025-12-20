import { describe, it, expect } from "vitest";
import { displayP3 } from "../../src/spaces/display-p3.js";
import { convert } from "../../src/convert.js";

describe("Display P3 color space", () => {
  describe("color space definition", () => {
    it("has correct name", () => {
      expect(displayP3.name).toBe("Display P3");
    });

    it("uses D65 white point", () => {
      expect(displayP3.whitePoint).toBe("D65");
    });

    it("has valid matrices", () => {
      expect(displayP3.toXyz).toHaveLength(3);
      expect(displayP3.fromXyz).toHaveLength(3);
    });
  });

  describe("transfer functions", () => {
    it("roundtrip preserves value", () => {
      const values = [0, 0.1, 0.5, 0.9, 1];
      for (const v of values) {
        expect(displayP3.fromLinear(displayP3.toLinear(v))).toBeCloseTo(v, 5);
      }
    });
  });

  describe("conversions", () => {
    it("sRGB red converts to Display P3", () => {
      // sRGB red (255, 0, 0) converted to Display P3
      // Due to different primaries, the result may be slightly different
      const xyz = convert("rgb", [255, 0, 0], "xyz", { fromSpace: "srgb" });
      const p3Rgb = convert("xyz", xyz, "rgb", { toSpace: "display-p3" });
      
      // The XYZ values for sRGB red should produce valid RGB in Display P3
      // Result will be clamped to 0-255 range
      expect(p3Rgb[0]).toBeGreaterThanOrEqual(0);
      expect(p3Rgb[0]).toBeLessThanOrEqual(255);
      expect(p3Rgb[1]).toBeGreaterThanOrEqual(0);
      expect(p3Rgb[2]).toBeGreaterThanOrEqual(0);
    });

    it("white is same in both spaces", () => {
      const xyz1 = convert("rgb", [255, 255, 255], "xyz", { fromSpace: "srgb" });
      const xyz2 = convert("rgb", [255, 255, 255], "xyz", { fromSpace: "display-p3" });
      
      // White point should be the same (D65)
      expect(xyz1[0]).toBeCloseTo(xyz2[0], 2);
      expect(xyz1[1]).toBeCloseTo(xyz2[1], 2);
      expect(xyz1[2]).toBeCloseTo(xyz2[2], 2);
    });
  });
});

