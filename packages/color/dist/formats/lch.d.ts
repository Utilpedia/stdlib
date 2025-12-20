import type { LabColor, LchColor } from "../types.js";
/**
 * Convert CIE LAB to CIE LCH (cylindrical LAB).
 * L is unchanged, C is chroma (distance from center), H is hue angle.
 */
export declare function labToLch(lab: LabColor): LchColor;
/**
 * Convert CIE LCH to CIE LAB.
 */
export declare function lchToLab(lch: LchColor): LabColor;
//# sourceMappingURL=lch.d.ts.map