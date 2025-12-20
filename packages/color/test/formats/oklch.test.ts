import { describe, it, expect } from "vitest";
import { convert } from "../../src/convert.js";
import { xyzToOklch, oklchToXyz } from "../../src/formats/oklch.js";

describe("OKLCH format", () => {
  describe("RGB to OKLCH", () => {
    it("converts white correctly", () => {
      const oklch = convert("rgb", [255, 255, 255], "oklch");
      expect(oklch[0]).toBeCloseTo(1, 1); // L ≈ 1 for white
      expect(oklch[1]).toBeCloseTo(0, 2); // C ≈ 0 (achromatic)
    });

    it("converts black correctly", () => {
      const oklch = convert("rgb", [0, 0, 0], "oklch");
      expect(oklch[0]).toBeCloseTo(0, 1); // L ≈ 0
      expect(oklch[1]).toBeCloseTo(0, 2); // C ≈ 0
    });

    it("converts red with high chroma", () => {
      const oklch = convert("rgb", [255, 0, 0], "oklch");
      expect(oklch[0]).toBeGreaterThan(0.5); // L is moderate
      expect(oklch[1]).toBeGreaterThan(0.2); // C is high for saturated red
      // H is around 29° for red in OKLCH
      expect(oklch[2]).toBeCloseTo(29, 0);
    });

    it("gray has zero chroma", () => {
      const oklch = convert("rgb", [128, 128, 128], "oklch");
      expect(oklch[1]).toBeCloseTo(0, 2); // C ≈ 0 for gray
    });
  });

  describe("OKLCH to RGB", () => {
    it("converts OKLCH white to RGB", () => {
      const rgb = convert("oklch", [1, 0, 0], "rgb");
      expect(rgb[0]).toBeCloseTo(255, 0);
      expect(rgb[1]).toBeCloseTo(255, 0);
      expect(rgb[2]).toBeCloseTo(255, 0);
    });

    it("converts OKLCH black to RGB", () => {
      const rgb = convert("oklch", [0, 0, 0], "rgb");
      expect(rgb).toEqual([0, 0, 0]);
    });
  });

  describe("roundtrip", () => {
    it("RGB -> OKLCH -> RGB preserves color", () => {
      const original: [number, number, number] = [200, 100, 50];
      const oklch = convert("rgb", original, "oklch");
      const back = convert("oklch", oklch, "rgb");
      expect(back[0]).toBeCloseTo(original[0], 0);
      expect(back[1]).toBeCloseTo(original[1], 0);
      expect(back[2]).toBeCloseTo(original[2], 0);
    });

    it("preserves various colors", () => {
      const colors: [number, number, number][] = [
        [255, 0, 0],
        [0, 255, 0],
        [0, 0, 255],
        [255, 255, 0],
        [0, 255, 255],
        [255, 0, 255],
      ];

      for (const original of colors) {
        const oklch = convert("rgb", original, "oklch");
        const back = convert("oklch", oklch, "rgb");
        expect(back[0]).toBeCloseTo(original[0], 0);
        expect(back[1]).toBeCloseTo(original[1], 0);
        expect(back[2]).toBeCloseTo(original[2], 0);
      }
    });
  });

  describe("XYZ to OKLCH direct", () => {
    it("D65 white gives L≈1, C≈0", () => {
      const oklch = xyzToOklch([0.95047, 1.0, 1.08883]);
      expect(oklch[0]).toBeCloseTo(1, 1);
      expect(oklch[1]).toBeCloseTo(0, 2);
    });
  });

  describe("OKLCH to XYZ direct", () => {
    it("L=1, C=0 gives approximately D65 white", () => {
      const xyz = oklchToXyz([1, 0, 0]);
      expect(xyz[0]).toBeCloseTo(0.95047, 1);
      expect(xyz[1]).toBeCloseTo(1.0, 1);
      expect(xyz[2]).toBeCloseTo(1.08883, 1);
    });
  });
});

