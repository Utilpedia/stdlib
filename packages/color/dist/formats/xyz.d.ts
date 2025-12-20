import type { ColorSpace, RgbColor, XyzColor } from "../types.js";
/**
 * Convert RGB (0-255) to CIE XYZ.
 * Goes through linear RGB using the color space's transfer function and matrix.
 */
export declare function rgbToXyz(rgb: RgbColor, space?: ColorSpace): XyzColor;
/**
 * Convert CIE XYZ to RGB (0-255).
 * Uses the color space's matrix and transfer function.
 */
export declare function xyzToRgb(xyz: XyzColor, space?: ColorSpace): RgbColor;
/**
 * D65 white point reference values.
 */
export declare const D65_WHITE: XyzColor;
/**
 * D50 white point reference values.
 */
export declare const D50_WHITE: XyzColor;
//# sourceMappingURL=xyz.d.ts.map