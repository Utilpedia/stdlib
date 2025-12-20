import type { HexColor, RgbColor, RgbaColor } from "../types.js";
/**
 * Parse a HEX color string to RGB or RGBA.
 * Supports #RGB, #RRGGBB, #RGBA, #RRGGBBAA formats.
 *
 * @throws {Error} If the HEX string is invalid.
 */
export declare function hexToRgb(hex: HexColor): RgbColor | RgbaColor;
/**
 * Convert RGB or RGBA to HEX string.
 */
export declare function rgbToHex(rgb: RgbColor | RgbaColor): HexColor;
//# sourceMappingURL=hex.d.ts.map