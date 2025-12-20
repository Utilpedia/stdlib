import { describe, it, expect } from "vitest";
import { convert } from "../../src/convert.js";
import { labToLch, lchToLab } from "../../src/formats/lch.js";

describe("LCH format", () => {
  describe("RGB to LCH", () => {
    it("converts white correctly", () => {
      const lch = convert("rgb", [255, 255, 255], "lch");
      expect(lch[0]).toBeCloseTo(100, 0); // L = 100
      expect(lch[1]).toBeCloseTo(0, 0); // C = 0 (achromatic)
    });

    it("converts black correctly", () => {
      const lch = convert("rgb", [0, 0, 0], "lch");
      expect(lch[0]).toBeCloseTo(0, 0); // L = 0
      expect(lch[1]).toBeCloseTo(0, 0); // C = 0
    });

    it("converts red correctly", () => {
      const lch = convert("rgb", [255, 0, 0], "lch");
      expect(lch[0]).toBeCloseTo(53.23, 0); // L
      expect(lch[1]).toBeGreaterThan(100); // C (chroma) is high for saturated red
      expect(lch[2]).toBeCloseTo(40, 0); // H (hue) around 40° for red
    });

    it("gray has zero chroma", () => {
      const lch = convert("rgb", [128, 128, 128], "lch");
      expect(lch[1]).toBeCloseTo(0, 0); // C = 0 for gray
    });
  });

  describe("LCH to RGB", () => {
    it("converts LCH white to RGB", () => {
      const rgb = convert("lch", [100, 0, 0], "rgb");
      expect(rgb).toEqual([255, 255, 255]);
    });

    it("converts LCH black to RGB", () => {
      const rgb = convert("lch", [0, 0, 0], "rgb");
      expect(rgb).toEqual([0, 0, 0]);
    });
  });

  describe("roundtrip", () => {
    it("RGB -> LCH -> RGB preserves color", () => {
      const original: [number, number, number] = [200, 100, 50];
      const lch = convert("rgb", original, "lch");
      const back = convert("lch", lch, "rgb");
      expect(back[0]).toBeCloseTo(original[0], 0);
      expect(back[1]).toBeCloseTo(original[1], 0);
      expect(back[2]).toBeCloseTo(original[2], 0);
    });
  });

  describe("LAB to LCH direct", () => {
    it("converts correctly", () => {
      // LAB(50, 30, 40)
      const lch = labToLch([50, 30, 40]);
      expect(lch[0]).toBe(50); // L unchanged
      expect(lch[1]).toBeCloseTo(50, 0); // C = sqrt(30² + 40²) = 50
      expect(lch[2]).toBeCloseTo(53.13, 0); // H = atan2(40, 30) ≈ 53.13°
    });
  });

  describe("LCH to LAB direct", () => {
    it("converts correctly", () => {
      const lab = lchToLab([50, 50, 53.13]);
      expect(lab[0]).toBe(50); // L unchanged
      expect(lab[1]).toBeCloseTo(30, 0); // a
      expect(lab[2]).toBeCloseTo(40, 0); // b
    });
  });
});

