import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";

/**
 * sRGB to XYZ matrix (D65 white point).
 * Source: IEC 61966-2-1:1999
 */
export const SRGB_TO_XYZ: Matrix3x3 = [
  [0.4124564, 0.3575761, 0.1804375],
  [0.2126729, 0.7151522, 0.0721750],
  [0.0193339, 0.1191920, 0.9503041],
];

/**
 * XYZ to sRGB matrix (D65 white point).
 * Source: IEC 61966-2-1:1999
 */
export const XYZ_TO_SRGB: Matrix3x3 = [
  [3.2404542, -1.5371385, -0.4985314],
  [-0.9692660, 1.8760108, 0.0415560],
  [0.0556434, -0.2040259, 1.0572252],
];

/**
 * Convert sRGB gamma-encoded value to linear.
 * Uses the official sRGB piecewise function.
 */
export function srgbToLinear(value: number): number {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return Math.pow((value + 0.055) / 1.055, 2.4);
}

/**
 * Convert linear value to sRGB gamma-encoded.
 * Uses the official sRGB piecewise function.
 */
export function linearToSrgb(value: number): number {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
}

/**
 * sRGB color space definition.
 */
export const srgb: ColorSpaceDefinition = {
  name: "sRGB",
  whitePoint: "D65",
  toXyz: SRGB_TO_XYZ,
  fromXyz: XYZ_TO_SRGB,
  toLinear: srgbToLinear,
  fromLinear: linearToSrgb,
};

