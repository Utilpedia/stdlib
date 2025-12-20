import type { RgbColor, RgbaColor } from "../types.js";
/**
 * Validate and normalize RGB values.
 * Clamps to 0-255 range and rounds to integers.
 */
export declare function normalizeRgb(rgb: RgbColor): RgbColor;
/**
 * Validate and normalize RGBA values.
 * Clamps RGB to 0-255 (rounded) and alpha to 0-1.
 */
export declare function normalizeRgba(rgba: RgbaColor): RgbaColor;
/**
 * Extract alpha from RGBA, or return 1 for RGB.
 */
export declare function getAlpha(color: RgbColor | RgbaColor): number;
/**
 * Add alpha channel to RGB.
 */
export declare function withAlpha(rgb: RgbColor, alpha: number): RgbaColor;
/**
 * Remove alpha channel from RGBA.
 */
export declare function stripAlpha(rgba: RgbaColor): RgbColor;
//# sourceMappingURL=rgb.d.ts.map