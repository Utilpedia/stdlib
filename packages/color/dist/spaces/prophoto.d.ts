import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";
/**
 * ProPhoto RGB to XYZ matrix (D50 white point).
 * Note: This is relative to D50, not D65!
 */
export declare const PROPHOTO_RGB_TO_XYZ_D50: Matrix3x3;
/**
 * XYZ to ProPhoto RGB matrix (D50 white point).
 */
export declare const XYZ_D50_TO_PROPHOTO_RGB: Matrix3x3;
/**
 * ProPhoto RGB color space definition.
 * Note: Uses D50 white point, requires chromatic adaptation for D65-based conversions.
 */
export declare const prophotoRgb: ColorSpaceDefinition;
//# sourceMappingURL=prophoto.d.ts.map