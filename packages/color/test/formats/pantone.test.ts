import { describe, it, expect } from "vitest";
import { convert } from "../../src/convert.js";
import {
  pantoneToHex,
  pantoneToRgb,
  getPantoneByCode,
  getPantoneByName,
  searchPantone,
  getAllPantoneColors,
} from "../../src/formats/pantone.js";

describe("Pantone format", () => {
  describe("pantoneToHex", () => {
    it("converts by code", () => {
      const hex = pantoneToHex("19-3909 TCX");
      expect(hex).toBe("#2E272A");
    });

    it("converts by name", () => {
      const hex = pantoneToHex("Black Bean");
      expect(hex).toBe("#2E272A");
    });

    it("is case-insensitive", () => {
      expect(pantoneToHex("black bean")).toBe("#2E272A");
      expect(pantoneToHex("BLACK BEAN")).toBe("#2E272A");
    });

    it("throws for unknown color", () => {
      expect(() => pantoneToHex("Not A Real Color")).toThrow(
        "Unknown Pantone color"
      );
    });
  });

  describe("pantoneToRgb", () => {
    it("converts to RGB array", () => {
      const rgb = pantoneToRgb("19-3909 TCX");
      expect(rgb).toEqual([46, 39, 42]);
    });
  });

  describe("getPantoneByCode", () => {
    it("returns entry by code", () => {
      const entry = getPantoneByCode("19-3909 TCX");
      expect(entry.code).toBe("19-3909 TCX");
      expect(entry.name).toBe("Black Bean");
      expect(entry.hex).toBe("#2E272A");
    });

    it("throws for unknown code", () => {
      expect(() => getPantoneByCode("99-9999 XYZ")).toThrow(
        "Unknown Pantone code"
      );
    });
  });

  describe("getPantoneByName", () => {
    it("returns entry by name", () => {
      const entry = getPantoneByName("Black Bean");
      expect(entry.code).toBe("19-3909 TCX");
    });

    it("is case-insensitive", () => {
      const entry = getPantoneByName("black bean");
      expect(entry.name).toBe("Black Bean");
    });
  });

  describe("searchPantone", () => {
    it("finds colors by partial name", () => {
      const results = searchPantone("Black");
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((r) => r.name === "Black Bean")).toBe(true);
    });

    it("finds colors by partial code", () => {
      const results = searchPantone("19-3909");
      expect(results.length).toBeGreaterThan(0);
    });
  });

  describe("getAllPantoneColors", () => {
    it("returns all colors", () => {
      const all = getAllPantoneColors();
      expect(all.length).toBeGreaterThan(20000);
    });
  });

  describe("convert() with Pantone input", () => {
    it("converts Pantone to HEX", () => {
      const hex = convert("pantone", "Black Bean", "hex");
      expect(hex).toBe("#2e272a");
    });

    it("converts Pantone to RGB", () => {
      const rgb = convert("pantone", "19-3909 TCX", "rgb");
      expect(rgb).toEqual([46, 39, 42]);
    });

    it("converts Pantone to HSL", () => {
      const hsl = convert("pantone", "Black Bean", "hsl");
      expect(hsl[0]).toBeCloseTo(334, 0); // Hue
    });

    it("converts Pantone to LAB", () => {
      const lab = convert("pantone", "Black Bean", "lab");
      expect(lab[0]).toBeGreaterThan(0); // L
    });
  });

  describe("convert() with Pantone output (not allowed)", () => {
    it("throws when trying to convert to Pantone", () => {
      expect(() => convert("rgb", [255, 0, 0], "pantone")).toThrow(
        "Cannot convert to Pantone"
      );
    });
  });
});

