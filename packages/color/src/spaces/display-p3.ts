import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";

/**
 * Display P3 to XYZ matrix (D65 white point).
 * Source: CSS Color Level 4 specification
 */
export const DISPLAY_P3_TO_XYZ: Matrix3x3 = [
  [0.4865709, 0.2656677, 0.1982173],
  [0.2289746, 0.6917385, 0.0792869],
  [0.0000000, 0.0451134, 1.0439444],
];

/**
 * XYZ to Display P3 matrix (D65 white point).
 */
export const XYZ_TO_DISPLAY_P3: Matrix3x3 = [
  [2.4934969, -0.9313836, -0.4027108],
  [-0.8294890, 1.7626641, 0.0236247],
  [0.0358458, -0.0761724, 0.9568845],
];

/**
 * Display P3 uses the same transfer function as sRGB.
 */
function displayP3ToLinear(value: number): number {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return Math.pow((value + 0.055) / 1.055, 2.4);
}

function linearToDisplayP3(value: number): number {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
}

/**
 * Display P3 color space definition.
 */
export const displayP3: ColorSpaceDefinition = {
  name: "Display P3",
  whitePoint: "D65",
  toXyz: DISPLAY_P3_TO_XYZ,
  fromXyz: XYZ_TO_DISPLAY_P3,
  toLinear: displayP3ToLinear,
  fromLinear: linearToDisplayP3,
};

