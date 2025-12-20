/**
 * Clamp a value to a range.
 */
export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
/**
 * Clamp RGB values to 0-255 range and round to integers.
 */
export function clampRgb(r, g, b) {
    return [
        Math.round(clamp(r, 0, 255)),
        Math.round(clamp(g, 0, 255)),
        Math.round(clamp(b, 0, 255)),
    ];
}
/**
 * Normalize a hue value to 0-360 range.
 */
export function normalizeHue(hue) {
    hue = hue % 360;
    if (hue < 0) {
        hue = hue + 360;
    }
    // Handle -0 edge case
    return hue === 0 ? 0 : hue;
}
//# sourceMappingURL=clamp.js.map