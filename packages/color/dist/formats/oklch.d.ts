import type { OklchColor, XyzColor } from "../types.js";
/**
 * Convert CIE XYZ (D65) to OKLAB.
 */
export declare function xyzToOklab(xyz: XyzColor): [number, number, number];
/**
 * Convert OKLAB to CIE XYZ (D65).
 */
export declare function oklabToXyz(lab: [number, number, number]): XyzColor;
/**
 * Convert CIE XYZ (D65) to OKLCH.
 */
export declare function xyzToOklch(xyz: XyzColor): OklchColor;
/**
 * Convert OKLCH to CIE XYZ (D65).
 */
export declare function oklchToXyz(oklch: OklchColor): XyzColor;
//# sourceMappingURL=oklch.d.ts.map