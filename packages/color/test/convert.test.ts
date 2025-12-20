import { describe, it, expect } from "vitest";
import { convert } from "../src/convert.js";

describe("convert", () => {
  describe("HEX conversions", () => {
    it("converts HEX to RGB", () => {
      expect(convert("hex", "#ff8000", "rgb")).toEqual([255, 128, 0]);
      expect(convert("hex", "#000000", "rgb")).toEqual([0, 0, 0]);
      expect(convert("hex", "#ffffff", "rgb")).toEqual([255, 255, 255]);
    });

    it("converts shorthand HEX to RGB", () => {
      expect(convert("hex", "#f80", "rgb")).toEqual([255, 136, 0]);
      expect(convert("hex", "#000", "rgb")).toEqual([0, 0, 0]);
      expect(convert("hex", "#fff", "rgb")).toEqual([255, 255, 255]);
    });

    it("converts HEX with alpha to RGBA", () => {
      expect(convert("hex", "#ff8000ff", "rgba")).toEqual([255, 128, 0, 1]);
      expect(convert("hex", "#ff800080", "rgba")[3]).toBeCloseTo(0.5, 1);
      expect(convert("hex", "#ff800000", "rgba")).toEqual([255, 128, 0, 0]);
    });

    it("converts HEX to HSL", () => {
      const hsl = convert("hex", "#ff0000", "hsl");
      expect(hsl[0]).toBeCloseTo(0, 0); // Red = 0° hue
      expect(hsl[1]).toBeCloseTo(100, 0); // Full saturation
      expect(hsl[2]).toBeCloseTo(50, 0); // 50% lightness
    });

    it("converts HEX to HSV", () => {
      const hsv = convert("hex", "#ff0000", "hsv");
      expect(hsv[0]).toBeCloseTo(0, 0); // Red = 0° hue
      expect(hsv[1]).toBeCloseTo(100, 0); // Full saturation
      expect(hsv[2]).toBeCloseTo(100, 0); // Full value
    });
  });

  describe("RGB conversions", () => {
    it("converts RGB to HEX", () => {
      expect(convert("rgb", [255, 128, 0], "hex")).toBe("#ff8000");
      expect(convert("rgb", [0, 0, 0], "hex")).toBe("#000000");
      expect(convert("rgb", [255, 255, 255], "hex")).toBe("#ffffff");
    });

    it("converts RGB to HSL", () => {
      // Pure red
      const red = convert("rgb", [255, 0, 0], "hsl");
      expect(red[0]).toBeCloseTo(0, 0);
      expect(red[1]).toBeCloseTo(100, 0);
      expect(red[2]).toBeCloseTo(50, 0);

      // Pure green
      const green = convert("rgb", [0, 255, 0], "hsl");
      expect(green[0]).toBeCloseTo(120, 0);

      // Pure blue
      const blue = convert("rgb", [0, 0, 255], "hsl");
      expect(blue[0]).toBeCloseTo(240, 0);

      // Gray (achromatic)
      const gray = convert("rgb", [128, 128, 128], "hsl");
      expect(gray[1]).toBeCloseTo(0, 0); // No saturation
    });

    it("converts RGB to HSV", () => {
      // Pure red
      const red = convert("rgb", [255, 0, 0], "hsv");
      expect(red[0]).toBeCloseTo(0, 0);
      expect(red[1]).toBeCloseTo(100, 0);
      expect(red[2]).toBeCloseTo(100, 0);

      // Black
      const black = convert("rgb", [0, 0, 0], "hsv");
      expect(black[2]).toBeCloseTo(0, 0);

      // White
      const white = convert("rgb", [255, 255, 255], "hsv");
      expect(white[1]).toBeCloseTo(0, 0); // No saturation
      expect(white[2]).toBeCloseTo(100, 0); // Full value
    });

    it("converts RGBA to HEX with alpha", () => {
      expect(convert("rgba", [255, 128, 0, 1], "hex")).toBe("#ff8000ff");
      expect(convert("rgba", [255, 128, 0, 0], "hex")).toBe("#ff800000");
    });
  });

  describe("HSL conversions", () => {
    it("converts HSL to RGB", () => {
      // Red
      expect(convert("hsl", [0, 100, 50], "rgb")).toEqual([255, 0, 0]);
      // Green
      expect(convert("hsl", [120, 100, 50], "rgb")).toEqual([0, 255, 0]);
      // Blue
      expect(convert("hsl", [240, 100, 50], "rgb")).toEqual([0, 0, 255]);
      // White
      expect(convert("hsl", [0, 0, 100], "rgb")).toEqual([255, 255, 255]);
      // Black
      expect(convert("hsl", [0, 0, 0], "rgb")).toEqual([0, 0, 0]);
    });

    it("converts HSL to HEX", () => {
      expect(convert("hsl", [0, 100, 50], "hex")).toBe("#ff0000");
      expect(convert("hsl", [120, 100, 50], "hex")).toBe("#00ff00");
      expect(convert("hsl", [240, 100, 50], "hex")).toBe("#0000ff");
    });

    it("converts HSLA to RGBA", () => {
      const rgba = convert("hsla", [0, 100, 50, 0.5], "rgba");
      expect(rgba).toEqual([255, 0, 0, 0.5]);
    });
  });

  describe("HSV conversions", () => {
    it("converts HSV to RGB", () => {
      // Red
      expect(convert("hsv", [0, 100, 100], "rgb")).toEqual([255, 0, 0]);
      // Green
      expect(convert("hsv", [120, 100, 100], "rgb")).toEqual([0, 255, 0]);
      // Blue
      expect(convert("hsv", [240, 100, 100], "rgb")).toEqual([0, 0, 255]);
      // White
      expect(convert("hsv", [0, 0, 100], "rgb")).toEqual([255, 255, 255]);
      // Black
      expect(convert("hsv", [0, 0, 0], "rgb")).toEqual([0, 0, 0]);
    });

    it("converts HSV to HEX", () => {
      expect(convert("hsv", [0, 100, 100], "hex")).toBe("#ff0000");
    });

    it("converts HSVA to RGBA", () => {
      const rgba = convert("hsva", [0, 100, 100, 0.5], "rgba");
      expect(rgba).toEqual([255, 0, 0, 0.5]);
    });
  });

  describe("same format returns same value", () => {
    it("returns same HEX", () => {
      expect(convert("hex", "#ff8000", "hex")).toBe("#ff8000");
    });

    it("returns same RGB", () => {
      expect(convert("rgb", [255, 128, 0], "rgb")).toEqual([255, 128, 0]);
    });

    it("returns same HSL", () => {
      expect(convert("hsl", [30, 100, 50], "hsl")).toEqual([30, 100, 50]);
    });
  });
});

