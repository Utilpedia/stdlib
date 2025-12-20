import type { RgbColor, RgbaColor } from "../types.js";
import { clamp } from "../utils/clamp.js";

/**
 * Validate and normalize RGB values.
 * Clamps to 0-255 range and rounds to integers.
 */
export function normalizeRgb(rgb: RgbColor): RgbColor {
  return [
    Math.round(clamp(rgb[0], 0, 255)),
    Math.round(clamp(rgb[1], 0, 255)),
    Math.round(clamp(rgb[2], 0, 255)),
  ];
}

/**
 * Validate and normalize RGBA values.
 * Clamps RGB to 0-255 (rounded) and alpha to 0-1.
 */
export function normalizeRgba(rgba: RgbaColor): RgbaColor {
  return [
    Math.round(clamp(rgba[0], 0, 255)),
    Math.round(clamp(rgba[1], 0, 255)),
    Math.round(clamp(rgba[2], 0, 255)),
    clamp(rgba[3], 0, 1),
  ];
}

/**
 * Extract alpha from RGBA, or return 1 for RGB.
 */
export function getAlpha(color: RgbColor | RgbaColor): number {
  return color.length === 4 ? color[3] : 1;
}

/**
 * Add alpha channel to RGB.
 */
export function withAlpha(rgb: RgbColor, alpha: number): RgbaColor {
  return [rgb[0], rgb[1], rgb[2], clamp(alpha, 0, 1)];
}

/**
 * Remove alpha channel from RGBA.
 */
export function stripAlpha(rgba: RgbaColor): RgbColor {
  return [rgba[0], rgba[1], rgba[2]];
}

