import { clamp } from "../utils/clamp.js";
/**
 * Convert RGB (0-255) to CMYK (0-100).
 *
 * Note: This uses the naive/simple CMYK conversion formula.
 * For accurate print production, ICC profiles should be used.
 * This implementation is suitable for web use and preview purposes.
 */
export function rgbToCmyk(rgb) {
    // Normalize RGB to 0-1
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    // Calculate K (key/black)
    const k = 1 - Math.max(r, g, b);
    // Handle pure black
    if (k === 1) {
        return [0, 0, 0, 100];
    }
    // Calculate CMY
    const c = (1 - r - k) / (1 - k);
    const m = (1 - g - k) / (1 - k);
    const y = (1 - b - k) / (1 - k);
    // Return as percentages (0-100)
    return [
        Math.round(clamp(c * 100, 0, 100)),
        Math.round(clamp(m * 100, 0, 100)),
        Math.round(clamp(y * 100, 0, 100)),
        Math.round(clamp(k * 100, 0, 100)),
    ];
}
/**
 * Convert CMYK (0-100) to RGB (0-255).
 *
 * Note: This uses the naive/simple CMYK conversion formula.
 * For accurate print production, ICC profiles should be used.
 */
export function cmykToRgb(cmyk) {
    // Normalize to 0-1
    const c = cmyk[0] / 100;
    const m = cmyk[1] / 100;
    const y = cmyk[2] / 100;
    const k = cmyk[3] / 100;
    // Calculate RGB
    const r = (1 - c) * (1 - k);
    const g = (1 - m) * (1 - k);
    const b = (1 - y) * (1 - k);
    // Return as 0-255
    return [
        Math.round(clamp(r * 255, 0, 255)),
        Math.round(clamp(g * 255, 0, 255)),
        Math.round(clamp(b * 255, 0, 255)),
    ];
}
//# sourceMappingURL=cmyk.js.map