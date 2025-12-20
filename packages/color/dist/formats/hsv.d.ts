import type { HsvColor, HsvaColor, RgbColor, RgbaColor } from "../types.js";
/**
 * Convert RGB (0-255) to HSV.
 * H is 0-360, S and V are 0-100.
 */
export declare function rgbToHsv(rgb: RgbColor): HsvColor;
/**
 * Convert RGBA to HSVA.
 */
export declare function rgbaToHsva(rgba: RgbaColor): HsvaColor;
/**
 * Convert HSV to RGB (0-255).
 */
export declare function hsvToRgb(hsv: HsvColor): RgbColor;
/**
 * Convert HSVA to RGBA.
 */
export declare function hsvaToRgba(hsva: HsvaColor): RgbaColor;
//# sourceMappingURL=hsv.d.ts.map