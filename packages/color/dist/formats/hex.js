import { clamp } from "../utils/clamp.js";
/**
 * Parse a HEX color string to RGB or RGBA.
 * Supports #RGB, #RRGGBB, #RGBA, #RRGGBBAA formats.
 *
 * @throws {Error} If the HEX string is invalid.
 */
export function hexToRgb(hex) {
    // Remove # if present
    let h = hex.startsWith("#") ? hex.slice(1) : hex;
    // Expand shorthand (#RGB -> #RRGGBB, #RGBA -> #RRGGBBAA)
    if (h.length === 3) {
        h = (h[0] ?? "") + (h[0] ?? "") + (h[1] ?? "") + (h[1] ?? "") + (h[2] ?? "") + (h[2] ?? "");
    }
    else if (h.length === 4) {
        h = (h[0] ?? "") + (h[0] ?? "") + (h[1] ?? "") + (h[1] ?? "") + (h[2] ?? "") + (h[2] ?? "") + (h[3] ?? "") + (h[3] ?? "");
    }
    if (h.length !== 6 && h.length !== 8) {
        throw new Error(`Invalid HEX color: ${hex}`);
    }
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
        throw new Error(`Invalid HEX color: ${hex}`);
    }
    if (h.length === 8) {
        const a = parseInt(h.slice(6, 8), 16) / 255;
        return [r, g, b, a];
    }
    return [r, g, b];
}
/**
 * Convert RGB or RGBA to HEX string.
 */
export function rgbToHex(rgb) {
    const r = Math.round(clamp(rgb[0], 0, 255))
        .toString(16)
        .padStart(2, "0");
    const g = Math.round(clamp(rgb[1], 0, 255))
        .toString(16)
        .padStart(2, "0");
    const b = Math.round(clamp(rgb[2], 0, 255))
        .toString(16)
        .padStart(2, "0");
    if (rgb.length === 4) {
        const a = Math.round(clamp(rgb[3], 0, 1) * 255)
            .toString(16)
            .padStart(2, "0");
        return `#${r}${g}${b}${a}`;
    }
    return `#${r}${g}${b}`;
}
//# sourceMappingURL=hex.js.map