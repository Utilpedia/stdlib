import type { CmykColor, RgbColor } from "../types.js";
/**
 * Convert RGB (0-255) to CMYK (0-100).
 *
 * Note: This uses the naive/simple CMYK conversion formula.
 * For accurate print production, ICC profiles should be used.
 * This implementation is suitable for web use and preview purposes.
 */
export declare function rgbToCmyk(rgb: RgbColor): CmykColor;
/**
 * Convert CMYK (0-100) to RGB (0-255).
 *
 * Note: This uses the naive/simple CMYK conversion formula.
 * For accurate print production, ICC profiles should be used.
 */
export declare function cmykToRgb(cmyk: CmykColor): RgbColor;
//# sourceMappingURL=cmyk.d.ts.map