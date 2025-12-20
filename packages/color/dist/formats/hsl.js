import { clamp, normalizeHue } from "../utils/clamp.js";
/**
 * Convert RGB (0-255) to HSL.
 * H is 0-360, S and L are 0-100.
 */
export function rgbToHsl(rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (delta !== 0) {
        s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
        switch (max) {
            case r:
                h = ((g - b) / delta + (g < b ? 6 : 0)) * 60;
                break;
            case g:
                h = ((b - r) / delta + 2) * 60;
                break;
            case b:
                h = ((r - g) / delta + 4) * 60;
                break;
        }
    }
    return [normalizeHue(h), s * 100, l * 100];
}
/**
 * Convert RGBA to HSLA.
 */
export function rgbaToHsla(rgba) {
    const [h, s, l] = rgbToHsl([rgba[0], rgba[1], rgba[2]]);
    return [h, s, l, rgba[3]];
}
/**
 * Convert HSL to RGB (0-255).
 */
export function hslToRgb(hsl) {
    const h = hsl[0] / 360;
    const s = hsl[1] / 100;
    const l = hsl[2] / 100;
    let r, g, b;
    if (s === 0) {
        // Achromatic
        r = g = b = l;
    }
    else {
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hueToRgb(p, q, h + 1 / 3);
        g = hueToRgb(p, q, h);
        b = hueToRgb(p, q, h - 1 / 3);
    }
    return [
        Math.round(clamp(r * 255, 0, 255)),
        Math.round(clamp(g * 255, 0, 255)),
        Math.round(clamp(b * 255, 0, 255)),
    ];
}
/**
 * Convert HSLA to RGBA.
 */
export function hslaToRgba(hsla) {
    const [r, g, b] = hslToRgb([hsla[0], hsla[1], hsla[2]]);
    return [r, g, b, hsla[3]];
}
/**
 * Helper function for HSL to RGB conversion.
 */
function hueToRgb(p, q, t) {
    if (t < 0)
        t += 1;
    if (t > 1)
        t -= 1;
    if (t < 1 / 6)
        return p + (q - p) * 6 * t;
    if (t < 1 / 2)
        return q;
    if (t < 2 / 3)
        return p + (q - p) * (2 / 3 - t) * 6;
    return p;
}
//# sourceMappingURL=hsl.js.map