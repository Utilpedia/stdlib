import { describe, it, expect } from "vitest";
import {
  adaptD65toD50,
  adaptD50toD65,
  D65_TO_D50,
  D50_TO_D65,
} from "../../src/utils/chromatic.js";
import { D65_WHITE, D50_WHITE } from "../../src/formats/xyz.js";
import { multiplyMatrices3x3 } from "../../src/utils/matrix.js";
import type { Matrix3x3 } from "../../src/types.js";

describe("chromatic adaptation", () => {
  describe("D65 to D50 adaptation", () => {
    it("adapts D65 white point to D50 white point", () => {
      const adapted = adaptD65toD50(D65_WHITE);
      expect(adapted[0]).toBeCloseTo(D50_WHITE[0], 3);
      expect(adapted[1]).toBeCloseTo(D50_WHITE[1], 3);
      expect(adapted[2]).toBeCloseTo(D50_WHITE[2], 3);
    });

    it("adapts black correctly (stays black)", () => {
      const adapted = adaptD65toD50([0, 0, 0]);
      expect(adapted[0]).toBeCloseTo(0, 5);
      expect(adapted[1]).toBeCloseTo(0, 5);
      expect(adapted[2]).toBeCloseTo(0, 5);
    });
  });

  describe("D50 to D65 adaptation", () => {
    it("adapts D50 white point to D65 white point", () => {
      const adapted = adaptD50toD65(D50_WHITE);
      expect(adapted[0]).toBeCloseTo(D65_WHITE[0], 3);
      expect(adapted[1]).toBeCloseTo(D65_WHITE[1], 3);
      expect(adapted[2]).toBeCloseTo(D65_WHITE[2], 3);
    });

    it("adapts black correctly (stays black)", () => {
      const adapted = adaptD50toD65([0, 0, 0]);
      expect(adapted[0]).toBeCloseTo(0, 5);
      expect(adapted[1]).toBeCloseTo(0, 5);
      expect(adapted[2]).toBeCloseTo(0, 5);
    });
  });

  describe("roundtrip", () => {
    it("D65 -> D50 -> D65 preserves color", () => {
      const original = D65_WHITE;
      const d50 = adaptD65toD50(original);
      const back = adaptD50toD65(d50);
      expect(back[0]).toBeCloseTo(original[0], 3);
      expect(back[1]).toBeCloseTo(original[1], 3);
      expect(back[2]).toBeCloseTo(original[2], 3);
    });

    it("D50 -> D65 -> D50 preserves color", () => {
      const original = D50_WHITE;
      const d65 = adaptD50toD65(original);
      const back = adaptD65toD50(d65);
      expect(back[0]).toBeCloseTo(original[0], 3);
      expect(back[1]).toBeCloseTo(original[1], 3);
      expect(back[2]).toBeCloseTo(original[2], 3);
    });

    it("arbitrary color roundtrips", () => {
      const testColors: [number, number, number][] = [
        [0.5, 0.5, 0.5],
        [0.412, 0.213, 0.019], // Approx sRGB red in XYZ
        [0.077, 0.715, 0.072], // Approx sRGB green in XYZ
      ];

      for (const original of testColors) {
        const d50 = adaptD65toD50(original);
        const back = adaptD50toD65(d50);
        expect(back[0]).toBeCloseTo(original[0], 3);
        expect(back[1]).toBeCloseTo(original[1], 3);
        expect(back[2]).toBeCloseTo(original[2], 3);
      }
    });
  });

  describe("matrix properties", () => {
    it("D65_TO_D50 and D50_TO_D65 are inverses", () => {
      // Multiply the matrices together - should get identity
      const product = multiplyMatrices3x3(D50_TO_D65, D65_TO_D50);
      
      // Should be close to identity matrix
      expect(product[0][0]).toBeCloseTo(1, 3);
      expect(product[0][1]).toBeCloseTo(0, 3);
      expect(product[0][2]).toBeCloseTo(0, 3);
      expect(product[1][0]).toBeCloseTo(0, 3);
      expect(product[1][1]).toBeCloseTo(1, 3);
      expect(product[1][2]).toBeCloseTo(0, 3);
      expect(product[2][0]).toBeCloseTo(0, 3);
      expect(product[2][1]).toBeCloseTo(0, 3);
      expect(product[2][2]).toBeCloseTo(1, 3);
    });
  });
});

