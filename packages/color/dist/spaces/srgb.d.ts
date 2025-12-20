import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";
/**
 * sRGB to XYZ matrix (D65 white point).
 * Source: IEC 61966-2-1:1999
 */
export declare const SRGB_TO_XYZ: Matrix3x3;
/**
 * XYZ to sRGB matrix (D65 white point).
 * Source: IEC 61966-2-1:1999
 */
export declare const XYZ_TO_SRGB: Matrix3x3;
/**
 * Convert sRGB gamma-encoded value to linear.
 * Uses the official sRGB piecewise function.
 */
export declare function srgbToLinear(value: number): number;
/**
 * Convert linear value to sRGB gamma-encoded.
 * Uses the official sRGB piecewise function.
 */
export declare function linearToSrgb(value: number): number;
/**
 * sRGB color space definition.
 */
export declare const srgb: ColorSpaceDefinition;
//# sourceMappingURL=srgb.d.ts.map