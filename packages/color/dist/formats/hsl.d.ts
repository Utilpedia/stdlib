import type { HslColor, HslaColor, RgbColor, RgbaColor } from "../types.js";
/**
 * Convert RGB (0-255) to HSL.
 * H is 0-360, S and L are 0-100.
 */
export declare function rgbToHsl(rgb: RgbColor): HslColor;
/**
 * Convert RGBA to HSLA.
 */
export declare function rgbaToHsla(rgba: RgbaColor): HslaColor;
/**
 * Convert HSL to RGB (0-255).
 */
export declare function hslToRgb(hsl: HslColor): RgbColor;
/**
 * Convert HSLA to RGBA.
 */
export declare function hslaToRgba(hsla: HslaColor): RgbaColor;
//# sourceMappingURL=hsl.d.ts.map