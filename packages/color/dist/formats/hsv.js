import { clamp, normalizeHue } from "../utils/clamp.js";
/**
 * Convert RGB (0-255) to HSV.
 * H is 0-360, S and V are 0-100.
 */
export function rgbToHsv(rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    const s = max === 0 ? 0 : delta / max;
    const v = max;
    if (delta !== 0) {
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
    return [normalizeHue(h), s * 100, v * 100];
}
/**
 * Convert RGBA to HSVA.
 */
export function rgbaToHsva(rgba) {
    const [h, s, v] = rgbToHsv([rgba[0], rgba[1], rgba[2]]);
    return [h, s, v, rgba[3]];
}
/**
 * Convert HSV to RGB (0-255).
 */
export function hsvToRgb(hsv) {
    const h = hsv[0] / 60;
    const s = hsv[1] / 100;
    const v = hsv[2] / 100;
    const i = Math.floor(h) % 6;
    const f = h - Math.floor(h);
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    let r, g, b;
    switch (i) {
        case 0:
            r = v;
            g = t;
            b = p;
            break;
        case 1:
            r = q;
            g = v;
            b = p;
            break;
        case 2:
            r = p;
            g = v;
            b = t;
            break;
        case 3:
            r = p;
            g = q;
            b = v;
            break;
        case 4:
            r = t;
            g = p;
            b = v;
            break;
        default:
            r = v;
            g = p;
            b = q;
            break;
    }
    return [
        Math.round(clamp(r * 255, 0, 255)),
        Math.round(clamp(g * 255, 0, 255)),
        Math.round(clamp(b * 255, 0, 255)),
    ];
}
/**
 * Convert HSVA to RGBA.
 */
export function hsvaToRgba(hsva) {
    const [r, g, b] = hsvToRgb([hsva[0], hsva[1], hsva[2]]);
    return [r, g, b, hsva[3]];
}
//# sourceMappingURL=hsv.js.map