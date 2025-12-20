import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";

/**
 * ProPhoto RGB to XYZ matrix (D50 white point).
 * Note: This is relative to D50, not D65!
 */
export const PROPHOTO_RGB_TO_XYZ_D50: Matrix3x3 = [
  [0.7976749, 0.1351917, 0.0313534],
  [0.2880402, 0.7118741, 0.0000857],
  [0.0000000, 0.0000000, 0.8252100],
];

/**
 * XYZ to ProPhoto RGB matrix (D50 white point).
 */
export const XYZ_D50_TO_PROPHOTO_RGB: Matrix3x3 = [
  [1.3459433, -0.2556075, -0.0511118],
  [-0.5445989, 1.5081673, 0.0205351],
  [0.0000000, 0.0000000, 1.2118128],
];

/**
 * ProPhoto RGB transfer function constants.
 */
const PROPHOTO_ET = 1 / 512; // Linear cutoff

/**
 * ProPhoto RGB to linear conversion.
 */
function prophotorgbToLinear(value: number): number {
  if (value < PROPHOTO_ET) {
    return value / 16;
  }
  return Math.pow(value, 1.8);
}

/**
 * Linear to ProPhoto RGB conversion.
 */
function linearToProphotorgb(value: number): number {
  if (value < PROPHOTO_ET / 16) {
    return value * 16;
  }
  return Math.pow(value, 1 / 1.8);
}

/**
 * ProPhoto RGB color space definition.
 * Note: Uses D50 white point, requires chromatic adaptation for D65-based conversions.
 */
export const prophotoRgb: ColorSpaceDefinition = {
  name: "ProPhoto RGB",
  whitePoint: "D50",
  toXyz: PROPHOTO_RGB_TO_XYZ_D50,
  fromXyz: XYZ_D50_TO_PROPHOTO_RGB,
  toLinear: prophotorgbToLinear,
  fromLinear: linearToProphotorgb,
};

