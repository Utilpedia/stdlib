import type { LabColor, XyzColor } from "../types.js";
/**
 * Convert CIE XYZ to CIE LAB (D65 illuminant).
 */
export declare function xyzToLab(xyz: XyzColor): LabColor;
/**
 * Convert CIE LAB to CIE XYZ (D65 illuminant).
 */
export declare function labToXyz(lab: LabColor): XyzColor;
//# sourceMappingURL=lab.d.ts.map