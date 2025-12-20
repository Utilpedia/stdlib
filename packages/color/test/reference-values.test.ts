import { describe, it, expect } from "vitest";
import { convert } from "../src/convert.js";

/**
 * Reference value tests using published values from authoritative sources:
 * - CSS Color Level 4 specification
 * - Bruce Lindbloom's color math site
 *
 * These tests verify that our color conversions match known correct values.
 */
describe("reference values", () => {
  describe("CSS Color 4 spec - sRGB to LAB", () => {
    it("white is LAB(100, 0, 0)", () => {
      const lab = convert("rgb", [255, 255, 255], "lab");
      expect(lab[0]).toBeCloseTo(100, 1);
      expect(lab[1]).toBeCloseTo(0, 1);
      expect(lab[2]).toBeCloseTo(0, 1);
    });

    it("black is LAB(0, 0, 0)", () => {
      const lab = convert("rgb", [0, 0, 0], "lab");
      expect(lab[0]).toBeCloseTo(0, 1);
      expect(lab[1]).toBeCloseTo(0, 1);
      expect(lab[2]).toBeCloseTo(0, 1);
    });

    it("sRGB red ≈ LAB(53.23, 80.11, 67.22)", () => {
      const lab = convert("rgb", [255, 0, 0], "lab");
      expect(lab[0]).toBeCloseTo(53.23, 0);
      expect(lab[1]).toBeCloseTo(80.11, 0);
      expect(lab[2]).toBeCloseTo(67.22, 0);
    });

    it("sRGB green ≈ LAB(87.74, -86.18, 83.18)", () => {
      const lab = convert("rgb", [0, 255, 0], "lab");
      expect(lab[0]).toBeCloseTo(87.74, 0);
      expect(lab[1]).toBeCloseTo(-86.18, 0);
      expect(lab[2]).toBeCloseTo(83.18, 0);
    });

    it("sRGB blue ≈ LAB(32.30, 79.20, -107.86)", () => {
      const lab = convert("rgb", [0, 0, 255], "lab");
      expect(lab[0]).toBeCloseTo(32.30, 0);
      expect(lab[1]).toBeCloseTo(79.20, 0);
      expect(lab[2]).toBeCloseTo(-107.86, 0);
    });
  });

  describe("CSS Color 4 spec - primary colors in HSL", () => {
    it("red is HSL(0, 100, 50)", () => {
      const hsl = convert("rgb", [255, 0, 0], "hsl");
      expect(hsl[0]).toBeCloseTo(0, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });

    it("lime is HSL(120, 100, 50)", () => {
      const hsl = convert("rgb", [0, 255, 0], "hsl");
      expect(hsl[0]).toBeCloseTo(120, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });

    it("blue is HSL(240, 100, 50)", () => {
      const hsl = convert("rgb", [0, 0, 255], "hsl");
      expect(hsl[0]).toBeCloseTo(240, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });

    it("yellow is HSL(60, 100, 50)", () => {
      const hsl = convert("rgb", [255, 255, 0], "hsl");
      expect(hsl[0]).toBeCloseTo(60, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });

    it("cyan is HSL(180, 100, 50)", () => {
      const hsl = convert("rgb", [0, 255, 255], "hsl");
      expect(hsl[0]).toBeCloseTo(180, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });

    it("magenta is HSL(300, 100, 50)", () => {
      const hsl = convert("rgb", [255, 0, 255], "hsl");
      expect(hsl[0]).toBeCloseTo(300, 0);
      expect(hsl[1]).toBeCloseTo(100, 0);
      expect(hsl[2]).toBeCloseTo(50, 0);
    });
  });

  describe("CSS Color 4 spec - XYZ values (D65)", () => {
    it("sRGB red ≈ XYZ(0.4124, 0.2126, 0.0193)", () => {
      const xyz = convert("rgb", [255, 0, 0], "xyz");
      expect(xyz[0]).toBeCloseTo(0.4124, 2);
      expect(xyz[1]).toBeCloseTo(0.2126, 2);
      expect(xyz[2]).toBeCloseTo(0.0193, 2);
    });

    it("sRGB green ≈ XYZ(0.3576, 0.7152, 0.1192)", () => {
      const xyz = convert("rgb", [0, 255, 0], "xyz");
      expect(xyz[0]).toBeCloseTo(0.3576, 2);
      expect(xyz[1]).toBeCloseTo(0.7152, 2);
      expect(xyz[2]).toBeCloseTo(0.1192, 2);
    });

    it("sRGB blue ≈ XYZ(0.1805, 0.0722, 0.9505)", () => {
      const xyz = convert("rgb", [0, 0, 255], "xyz");
      expect(xyz[0]).toBeCloseTo(0.1805, 2);
      expect(xyz[1]).toBeCloseTo(0.0722, 2);
      expect(xyz[2]).toBeCloseTo(0.9505, 2);
    });

    it("D65 white ≈ XYZ(0.9505, 1.0, 1.0888)", () => {
      const xyz = convert("rgb", [255, 255, 255], "xyz");
      expect(xyz[0]).toBeCloseTo(0.9505, 2);
      expect(xyz[1]).toBeCloseTo(1.0, 2);
      expect(xyz[2]).toBeCloseTo(1.0888, 2);
    });
  });

  describe("LCH hue angles", () => {
    it("red has hue ≈ 40° in LCH", () => {
      const lch = convert("rgb", [255, 0, 0], "lch");
      expect(lch[2]).toBeCloseTo(40, 0);
    });

    it("green has hue ≈ 136° in LCH", () => {
      const lch = convert("rgb", [0, 255, 0], "lch");
      expect(lch[2]).toBeCloseTo(136, 0);
    });

    it("blue has hue ≈ 306° in LCH", () => {
      const lch = convert("rgb", [0, 0, 255], "lch");
      expect(lch[2]).toBeCloseTo(306, 0);
    });
  });

  describe("OKLCH reference values", () => {
    it("white is approximately OKLCH(1, 0, 0)", () => {
      const oklch = convert("rgb", [255, 255, 255], "oklch");
      expect(oklch[0]).toBeCloseTo(1, 1);
      expect(oklch[1]).toBeCloseTo(0, 2);
    });

    it("black is approximately OKLCH(0, 0, 0)", () => {
      const oklch = convert("rgb", [0, 0, 0], "oklch");
      expect(oklch[0]).toBeCloseTo(0, 1);
      expect(oklch[1]).toBeCloseTo(0, 2);
    });

    it("red has high chroma and hue around 29°", () => {
      const oklch = convert("rgb", [255, 0, 0], "oklch");
      expect(oklch[0]).toBeGreaterThan(0.5);
      expect(oklch[1]).toBeGreaterThan(0.2);
      expect(oklch[2]).toBeCloseTo(29, 0);
    });
  });

  describe("CMYK reference values (naive conversion)", () => {
    it("red is CMYK(0, 100, 100, 0)", () => {
      const cmyk = convert("rgb", [255, 0, 0], "cmyk");
      expect(cmyk).toEqual([0, 100, 100, 0]);
    });

    it("cyan is CMYK(100, 0, 0, 0)", () => {
      const cmyk = convert("rgb", [0, 255, 255], "cmyk");
      expect(cmyk).toEqual([100, 0, 0, 0]);
    });

    it("50% gray is CMYK(0, 0, 0, 50)", () => {
      const cmyk = convert("rgb", [128, 128, 128], "cmyk");
      expect(cmyk[3]).toBeCloseTo(50, 0);
    });
  });
});

