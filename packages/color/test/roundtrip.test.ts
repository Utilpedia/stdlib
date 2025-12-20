import { describe, it, expect } from "vitest";
import { convert } from "../src/convert.js";

describe("roundtrip conversions", () => {
  const testColors = [
    { name: "red", rgb: [255, 0, 0] as [number, number, number] },
    { name: "green", rgb: [0, 255, 0] as [number, number, number] },
    { name: "blue", rgb: [0, 0, 255] as [number, number, number] },
    { name: "white", rgb: [255, 255, 255] as [number, number, number] },
    { name: "black", rgb: [0, 0, 0] as [number, number, number] },
    { name: "gray", rgb: [128, 128, 128] as [number, number, number] },
    { name: "orange", rgb: [255, 128, 0] as [number, number, number] },
    { name: "purple", rgb: [128, 0, 255] as [number, number, number] },
    { name: "cyan", rgb: [0, 255, 255] as [number, number, number] },
    { name: "magenta", rgb: [255, 0, 255] as [number, number, number] },
    { name: "yellow", rgb: [255, 255, 0] as [number, number, number] },
  ];

  describe("RGB -> HSL -> RGB", () => {
    testColors.forEach(({ name, rgb }) => {
      it(`preserves ${name}`, () => {
        const hsl = convert("rgb", rgb, "hsl");
        const back = convert("hsl", hsl, "rgb");
        expect(back[0]).toBeCloseTo(rgb[0], 0);
        expect(back[1]).toBeCloseTo(rgb[1], 0);
        expect(back[2]).toBeCloseTo(rgb[2], 0);
      });
    });
  });

  describe("RGB -> HSV -> RGB", () => {
    testColors.forEach(({ name, rgb }) => {
      it(`preserves ${name}`, () => {
        const hsv = convert("rgb", rgb, "hsv");
        const back = convert("hsv", hsv, "rgb");
        expect(back[0]).toBeCloseTo(rgb[0], 0);
        expect(back[1]).toBeCloseTo(rgb[1], 0);
        expect(back[2]).toBeCloseTo(rgb[2], 0);
      });
    });
  });

  describe("RGB -> HEX -> RGB", () => {
    testColors.forEach(({ name, rgb }) => {
      it(`preserves ${name}`, () => {
        const hex = convert("rgb", rgb, "hex");
        const back = convert("hex", hex, "rgb");
        expect(back).toEqual(rgb);
      });
    });
  });

  describe("HSL -> RGB -> HSL", () => {
    const hslColors = [
      { name: "red", hsl: [0, 100, 50] as [number, number, number] },
      { name: "green", hsl: [120, 100, 50] as [number, number, number] },
      { name: "blue", hsl: [240, 100, 50] as [number, number, number] },
      { name: "orange", hsl: [30, 100, 50] as [number, number, number] },
      { name: "light gray", hsl: [0, 0, 75] as [number, number, number] },
    ];

    hslColors.forEach(({ name, hsl }) => {
      it(`preserves ${name}`, () => {
        const rgb = convert("hsl", hsl, "rgb");
        const back = convert("rgb", rgb, "hsl");
        
        // Hue is undefined for achromatic colors
        if (hsl[1] > 0) {
          expect(back[0]).toBeCloseTo(hsl[0], 0);
        }
        expect(back[1]).toBeCloseTo(hsl[1], 0);
        expect(back[2]).toBeCloseTo(hsl[2], 0);
      });
    });
  });

  describe("alpha preservation", () => {
    it("RGBA -> HSLA -> RGBA preserves alpha", () => {
      const original: [number, number, number, number] = [255, 128, 0, 0.5];
      const hsla = convert("rgba", original, "hsla");
      const back = convert("hsla", hsla, "rgba");
      expect(back[3]).toBeCloseTo(original[3], 2);
    });

    it("RGBA -> HSVA -> RGBA preserves alpha", () => {
      const original: [number, number, number, number] = [255, 128, 0, 0.75];
      const hsva = convert("rgba", original, "hsva");
      const back = convert("hsva", hsva, "rgba");
      expect(back[3]).toBeCloseTo(original[3], 2);
    });

    it("HEX with alpha -> RGBA -> HEX preserves alpha", () => {
      const rgba = convert("hex", "#ff8000cc", "rgba");
      expect(rgba[3]).toBeCloseTo(0.8, 1);
      const back = convert("rgba", rgba, "hex");
      expect(back).toBe("#ff8000cc");
    });
  });
});

