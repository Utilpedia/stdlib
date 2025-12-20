import { describe, it, expect } from "vitest";
import { convert } from "../../src/convert.js";
import { xyzToLab, labToXyz } from "../../src/formats/lab.js";

describe("LAB format", () => {
  describe("RGB to LAB", () => {
    it("converts white correctly", () => {
      const lab = convert("rgb", [255, 255, 255], "lab");
      expect(lab[0]).toBeCloseTo(100, 0); // L = 100
      expect(lab[1]).toBeCloseTo(0, 0); // a = 0
      expect(lab[2]).toBeCloseTo(0, 0); // b = 0
    });

    it("converts black correctly", () => {
      const lab = convert("rgb", [0, 0, 0], "lab");
      expect(lab[0]).toBeCloseTo(0, 0); // L = 0
      expect(lab[1]).toBeCloseTo(0, 0);
      expect(lab[2]).toBeCloseTo(0, 0);
    });

    it("converts red correctly", () => {
      // sRGB red ≈ LAB(53.23, 80.11, 67.22)
      const lab = convert("rgb", [255, 0, 0], "lab");
      expect(lab[0]).toBeCloseTo(53.23, 0);
      expect(lab[1]).toBeCloseTo(80.11, 0);
      expect(lab[2]).toBeCloseTo(67.22, 0);
    });

    it("converts gray correctly", () => {
      const lab = convert("rgb", [128, 128, 128], "lab");
      expect(lab[1]).toBeCloseTo(0, 0); // a ≈ 0 for gray
      expect(lab[2]).toBeCloseTo(0, 0); // b ≈ 0 for gray
    });
  });

  describe("LAB to RGB", () => {
    it("converts LAB white to RGB", () => {
      const rgb = convert("lab", [100, 0, 0], "rgb");
      expect(rgb).toEqual([255, 255, 255]);
    });

    it("converts LAB black to RGB", () => {
      const rgb = convert("lab", [0, 0, 0], "rgb");
      expect(rgb).toEqual([0, 0, 0]);
    });
  });

  describe("roundtrip", () => {
    it("RGB -> LAB -> RGB preserves color", () => {
      const original: [number, number, number] = [200, 100, 50];
      const lab = convert("rgb", original, "lab");
      const back = convert("lab", lab, "rgb");
      expect(back[0]).toBeCloseTo(original[0], 0);
      expect(back[1]).toBeCloseTo(original[1], 0);
      expect(back[2]).toBeCloseTo(original[2], 0);
    });
  });

  describe("XYZ to LAB direct", () => {
    it("D65 white point gives L=100", () => {
      const lab = xyzToLab([0.95047, 1.0, 1.08883]);
      expect(lab[0]).toBeCloseTo(100, 1);
      expect(lab[1]).toBeCloseTo(0, 1);
      expect(lab[2]).toBeCloseTo(0, 1);
    });
  });

  describe("LAB to XYZ direct", () => {
    it("L=100 gives D65 white point", () => {
      const xyz = labToXyz([100, 0, 0]);
      expect(xyz[0]).toBeCloseTo(0.95047, 3);
      expect(xyz[1]).toBeCloseTo(1.0, 3);
      expect(xyz[2]).toBeCloseTo(1.08883, 3);
    });
  });
});

