import { describe, it, expect } from "vitest";
import { hexToRgb, rgbToHex } from "../../src/formats/hex.js";

describe("hex format", () => {
  describe("hexToRgb", () => {
    it("parses 6-digit hex", () => {
      expect(hexToRgb("#ff8000")).toEqual([255, 128, 0]);
      expect(hexToRgb("#000000")).toEqual([0, 0, 0]);
      expect(hexToRgb("#ffffff")).toEqual([255, 255, 255]);
    });

    it("parses 3-digit shorthand hex", () => {
      expect(hexToRgb("#f80")).toEqual([255, 136, 0]);
      expect(hexToRgb("#000")).toEqual([0, 0, 0]);
      expect(hexToRgb("#fff")).toEqual([255, 255, 255]);
    });

    it("parses 8-digit hex with alpha", () => {
      expect(hexToRgb("#ff8000ff")).toEqual([255, 128, 0, 1]);
      expect(hexToRgb("#ff800000")).toEqual([255, 128, 0, 0]);
      const half = hexToRgb("#ff80007f");
      expect(half[3]).toBeCloseTo(0.498, 2);
    });

    it("parses 4-digit shorthand hex with alpha", () => {
      const result = hexToRgb("#f80f");
      expect(result).toEqual([255, 136, 0, 1]);
    });

    it("parses hex without # prefix", () => {
      expect(hexToRgb("ff8000")).toEqual([255, 128, 0]);
    });

    it("throws for invalid hex length", () => {
      expect(() => hexToRgb("#12345")).toThrow("Invalid HEX color");
      expect(() => hexToRgb("#1234567")).toThrow("Invalid HEX color");
    });

    it("throws for invalid hex characters", () => {
      expect(() => hexToRgb("#gg0000")).toThrow("Invalid HEX color");
    });
  });

  describe("rgbToHex", () => {
    it("converts RGB to 6-digit hex", () => {
      expect(rgbToHex([255, 128, 0])).toBe("#ff8000");
      expect(rgbToHex([0, 0, 0])).toBe("#000000");
      expect(rgbToHex([255, 255, 255])).toBe("#ffffff");
    });

    it("converts RGBA to 8-digit hex", () => {
      expect(rgbToHex([255, 128, 0, 1])).toBe("#ff8000ff");
      expect(rgbToHex([255, 128, 0, 0])).toBe("#ff800000");
      expect(rgbToHex([255, 128, 0, 0.5])).toBe("#ff800080");
    });

    it("clamps out-of-range values", () => {
      expect(rgbToHex([300, -50, 128])).toBe("#ff0080");
    });

    it("rounds fractional values", () => {
      expect(rgbToHex([255.4, 127.6, 0.4])).toBe("#ff8000");
    });
  });
});

