/**
 * @packageDocumentation
 *
 * Color conversion utilities for `@utilpedia/color`.
 *
 * This package provides accurate color format conversion between
 * HEX, RGB, HSL, HSV, LAB, LCH, OKLCH, CMYK, XYZ, and Pantone formats.
 *
 * ## Supported Formats
 * - **RGB-based**: HEX, RGB, RGBA, HSL, HSLA, HSV, HSVA
 * - **Perceptual**: LAB, LCH, OKLCH, XYZ
 * - **Print**: CMYK
 * - **Lookup**: Pantone (input only, 20,970 colors)
 *
 * ## Alpha Channel Note
 * Alpha is preserved for RGB/HSL/HSV variants only.
 * Perceptual formats (LAB, LCH, OKLCH, XYZ) and CMYK do not include alpha.
 *
 * @example
 * ```ts
 * import { convert } from "@utilpedia/color";
 *
 * // Convert HEX to RGB
 * const rgb = convert('hex', '#ff8000', 'rgb');  // [255, 128, 0]
 *
 * // Convert RGB to HSL
 * const hsl = convert('rgb', [255, 128, 0], 'hsl');  // [30, 100, 50]
 *
 * // With alpha channel
 * const hsla = convert('rgba', [255, 128, 0, 0.5], 'hsla');  // [30, 100, 50, 0.5]
 *
 * // Pantone to HEX
 * const hex = convert('pantone', 'Black Bean', 'hex');  // "#2e272a"
 * ```
 */

// Main conversion function
export { convert } from "./convert.js";

// Types
export type {
  ColorFormat,
  ColorSpace,
  ColorValue,
  ConvertOptions,
  HexColor,
  RgbColor,
  RgbaColor,
  HslColor,
  HslaColor,
  HsvColor,
  HsvaColor,
  LabColor,
  LchColor,
  OklchColor,
  XyzColor,
  CmykColor,
  PantoneColor,
  ColorSpaceDefinition,
  Matrix3x3,
} from "./types.js";

// Individual format converters (for direct use)
export { hexToRgb, rgbToHex } from "./formats/hex.js";
export { rgbToHsl, rgbaToHsla, hslToRgb, hslaToRgba } from "./formats/hsl.js";
export { rgbToHsv, rgbaToHsva, hsvToRgb, hsvaToRgba } from "./formats/hsv.js";
export { rgbToXyz, xyzToRgb, D65_WHITE, D50_WHITE } from "./formats/xyz.js";
export { xyzToLab, labToXyz } from "./formats/lab.js";
export { labToLch, lchToLab } from "./formats/lch.js";
export { xyzToOklch, oklchToXyz, xyzToOklab, oklabToXyz } from "./formats/oklch.js";
export { rgbToCmyk, cmykToRgb } from "./formats/cmyk.js";
export {
  pantoneToHex,
  pantoneToRgb,
  getPantoneByCode,
  getPantoneByName,
  searchPantone,
  getAllPantoneColors,
  preloadPantoneData,
  type PantoneEntry,
} from "./formats/pantone.js";

// Color spaces
export { srgb } from "./spaces/srgb.js";
export { displayP3 } from "./spaces/display-p3.js";
export { adobeRgb } from "./spaces/adobe-rgb.js";
export { prophotoRgb } from "./spaces/prophoto.js";
export { getColorSpace, colorSpaces } from "./spaces/index.js";

// Utilities
export { clamp, clampRgb, normalizeHue } from "./utils/clamp.js";
export { multiplyMatrix3x3, multiplyMatrices3x3 } from "./utils/matrix.js";
export {
  adaptD65toD50,
  adaptD50toD65,
  D65_TO_D50,
  D50_TO_D65,
} from "./utils/chromatic.js";

