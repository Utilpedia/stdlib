import type { Matrix3x3, XyzColor } from "../types.js";
/**
 * Precomputed D65 to D50 chromatic adaptation matrix.
 */
export declare const D65_TO_D50: Matrix3x3;
/**
 * Precomputed D50 to D65 chromatic adaptation matrix.
 */
export declare const D50_TO_D65: Matrix3x3;
/**
 * Adapt XYZ color from D65 to D50 illuminant using Bradford transform.
 */
export declare function adaptD65toD50(xyz: XyzColor): XyzColor;
/**
 * Adapt XYZ color from D50 to D65 illuminant using Bradford transform.
 */
export declare function adaptD50toD65(xyz: XyzColor): XyzColor;
//# sourceMappingURL=chromatic.d.ts.map