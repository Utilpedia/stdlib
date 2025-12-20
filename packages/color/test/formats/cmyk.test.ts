import { describe, it, expect } from "vitest";
import { convert } from "../../src/convert.js";
import { rgbToCmyk, cmykToRgb } from "../../src/formats/cmyk.js";

describe("CMYK format", () => {
  describe("RGB to CMYK", () => {
    it("converts black correctly", () => {
      const cmyk = convert("rgb", [0, 0, 0], "cmyk");
      expect(cmyk).toEqual([0, 0, 0, 100]);
    });

    it("converts white correctly", () => {
      const cmyk = convert("rgb", [255, 255, 255], "cmyk");
      expect(cmyk).toEqual([0, 0, 0, 0]);
    });

    it("converts red correctly", () => {
      const cmyk = convert("rgb", [255, 0, 0], "cmyk");
      expect(cmyk).toEqual([0, 100, 100, 0]);
    });

    it("converts green correctly", () => {
      const cmyk = convert("rgb", [0, 255, 0], "cmyk");
      expect(cmyk).toEqual([100, 0, 100, 0]);
    });

    it("converts blue correctly", () => {
      const cmyk = convert("rgb", [0, 0, 255], "cmyk");
      expect(cmyk).toEqual([100, 100, 0, 0]);
    });

    it("converts cyan correctly", () => {
      const cmyk = convert("rgb", [0, 255, 255], "cmyk");
      expect(cmyk).toEqual([100, 0, 0, 0]);
    });

    it("converts magenta correctly", () => {
      const cmyk = convert("rgb", [255, 0, 255], "cmyk");
      expect(cmyk).toEqual([0, 100, 0, 0]);
    });

    it("converts yellow correctly", () => {
      const cmyk = convert("rgb", [255, 255, 0], "cmyk");
      expect(cmyk).toEqual([0, 0, 100, 0]);
    });

    it("converts gray correctly", () => {
      const cmyk = convert("rgb", [128, 128, 128], "cmyk");
      expect(cmyk[0]).toBe(0); // C
      expect(cmyk[1]).toBe(0); // M
      expect(cmyk[2]).toBe(0); // Y
      expect(cmyk[3]).toBeCloseTo(50, 0); // K ≈ 50%
    });
  });

  describe("CMYK to RGB", () => {
    it("converts black correctly", () => {
      const rgb = convert("cmyk", [0, 0, 0, 100], "rgb");
      expect(rgb).toEqual([0, 0, 0]);
    });

    it("converts white correctly", () => {
      const rgb = convert("cmyk", [0, 0, 0, 0], "rgb");
      expect(rgb).toEqual([255, 255, 255]);
    });

    it("converts red correctly", () => {
      const rgb = convert("cmyk", [0, 100, 100, 0], "rgb");
      expect(rgb).toEqual([255, 0, 0]);
    });

    it("converts green correctly", () => {
      const rgb = convert("cmyk", [100, 0, 100, 0], "rgb");
      expect(rgb).toEqual([0, 255, 0]);
    });

    it("converts blue correctly", () => {
      const rgb = convert("cmyk", [100, 100, 0, 0], "rgb");
      expect(rgb).toEqual([0, 0, 255]);
    });
  });

  describe("roundtrip", () => {
    it("RGB -> CMYK -> RGB preserves color (within CMYK precision)", () => {
      const testColors: [number, number, number][] = [
        [255, 0, 0],
        [0, 255, 0],
        [0, 0, 255],
        [255, 255, 0],
        [0, 255, 255],
        [255, 0, 255],
        [255, 255, 255],
        [0, 0, 0],
        [128, 64, 192],
      ];

      for (const original of testColors) {
        const cmyk = convert("rgb", original, "cmyk");
        const back = convert("cmyk", cmyk, "rgb");
        // CMYK uses integer percentages, so we allow ±3 precision loss
        expect(Math.abs(back[0] - original[0])).toBeLessThanOrEqual(3);
        expect(Math.abs(back[1] - original[1])).toBeLessThanOrEqual(3);
        expect(Math.abs(back[2] - original[2])).toBeLessThanOrEqual(3);
      }
    });
  });

  describe("direct functions", () => {
    it("rgbToCmyk handles edge cases", () => {
      expect(rgbToCmyk([0, 0, 0])).toEqual([0, 0, 0, 100]);
      expect(rgbToCmyk([255, 255, 255])).toEqual([0, 0, 0, 0]);
    });

    it("cmykToRgb handles edge cases", () => {
      expect(cmykToRgb([0, 0, 0, 100])).toEqual([0, 0, 0]);
      expect(cmykToRgb([0, 0, 0, 0])).toEqual([255, 255, 255]);
    });
  });
});

