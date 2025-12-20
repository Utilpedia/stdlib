import { describe, it, expect } from "vitest";
import { convert } from "../src/convert.js";
import { hexToRgb } from "../src/formats/hex.js";
import { normalizeHue } from "../src/utils/clamp.js";

describe("edge cases", () => {
  describe("HEX parsing", () => {
    it("handles lowercase hex", () => {
      expect(convert("hex", "#abcdef", "rgb")).toEqual([171, 205, 239]);
    });

    it("handles uppercase hex", () => {
      expect(convert("hex", "#ABCDEF", "rgb")).toEqual([171, 205, 239]);
    });

    it("handles mixed case hex", () => {
      expect(convert("hex", "#AbCdEf", "rgb")).toEqual([171, 205, 239]);
    });

    it("handles hex without # prefix", () => {
      expect(hexToRgb("ff8000")).toEqual([255, 128, 0]);
    });

    it("throws for invalid hex", () => {
      expect(() => hexToRgb("#gg0000")).toThrow();
      expect(() => hexToRgb("#12345")).toThrow();
      expect(() => hexToRgb("#1234567890")).toThrow();
    });
  });

  describe("hue normalization", () => {
    it("normalizes negative hue", () => {
      expect(normalizeHue(-30)).toBe(330);
      expect(normalizeHue(-360)).toBe(0);
      expect(normalizeHue(-720)).toBe(0);
    });

    it("normalizes hue > 360", () => {
      expect(normalizeHue(390)).toBe(30);
      expect(normalizeHue(720)).toBe(0);
      expect(normalizeHue(450)).toBe(90);
    });

    it("preserves valid hue", () => {
      expect(normalizeHue(0)).toBe(0);
      expect(normalizeHue(180)).toBe(180);
      expect(normalizeHue(359)).toBe(359);
    });
  });

  describe("achromatic colors (grays)", () => {
    it("gray has 0 saturation in HSL", () => {
      const hsl = convert("rgb", [128, 128, 128], "hsl");
      expect(hsl[1]).toBe(0);
    });

    it("gray has 0 saturation in HSV", () => {
      const hsv = convert("rgb", [128, 128, 128], "hsv");
      expect(hsv[1]).toBe(0);
    });

    it("white has 0 saturation and 100 lightness", () => {
      const hsl = convert("rgb", [255, 255, 255], "hsl");
      expect(hsl[1]).toBe(0);
      expect(hsl[2]).toBe(100);
    });

    it("black has 0 saturation and 0 lightness", () => {
      const hsl = convert("rgb", [0, 0, 0], "hsl");
      expect(hsl[1]).toBe(0);
      expect(hsl[2]).toBe(0);
    });
  });

  describe("primary colors", () => {
    it("red has hue 0", () => {
      expect(convert("rgb", [255, 0, 0], "hsl")[0]).toBeCloseTo(0, 0);
      expect(convert("rgb", [255, 0, 0], "hsv")[0]).toBeCloseTo(0, 0);
    });

    it("green has hue 120", () => {
      expect(convert("rgb", [0, 255, 0], "hsl")[0]).toBeCloseTo(120, 0);
      expect(convert("rgb", [0, 255, 0], "hsv")[0]).toBeCloseTo(120, 0);
    });

    it("blue has hue 240", () => {
      expect(convert("rgb", [0, 0, 255], "hsl")[0]).toBeCloseTo(240, 0);
      expect(convert("rgb", [0, 0, 255], "hsv")[0]).toBeCloseTo(240, 0);
    });

    it("yellow has hue 60", () => {
      expect(convert("rgb", [255, 255, 0], "hsl")[0]).toBeCloseTo(60, 0);
    });

    it("cyan has hue 180", () => {
      expect(convert("rgb", [0, 255, 255], "hsl")[0]).toBeCloseTo(180, 0);
    });

    it("magenta has hue 300", () => {
      expect(convert("rgb", [255, 0, 255], "hsl")[0]).toBeCloseTo(300, 0);
    });
  });

  describe("clamping", () => {
    it("clamps RGB values > 255", () => {
      const result = convert("hsl", [0, 100, 50], "rgb");
      expect(result[0]).toBeLessThanOrEqual(255);
      expect(result[1]).toBeLessThanOrEqual(255);
      expect(result[2]).toBeLessThanOrEqual(255);
    });

    it("clamps RGB values < 0", () => {
      const result = convert("hsl", [180, 100, 50], "rgb");
      expect(result[0]).toBeGreaterThanOrEqual(0);
      expect(result[1]).toBeGreaterThanOrEqual(0);
      expect(result[2]).toBeGreaterThanOrEqual(0);
    });
  });
});

