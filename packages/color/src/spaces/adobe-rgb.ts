import type { ColorSpaceDefinition, Matrix3x3 } from "../types.js";

/**
 * Adobe RGB (1998) to XYZ matrix (D65 white point).
 */
export const ADOBE_RGB_TO_XYZ: Matrix3x3 = [
  [0.5767309, 0.1855540, 0.1881852],
  [0.2973769, 0.6273491, 0.0752741],
  [0.0270343, 0.0706872, 0.9911085],
];

/**
 * XYZ to Adobe RGB (1998) matrix (D65 white point).
 */
export const XYZ_TO_ADOBE_RGB: Matrix3x3 = [
  [2.0413690, -0.5649464, -0.3446944],
  [-0.9692660, 1.8760108, 0.0415560],
  [0.0134474, -0.1183897, 1.0154096],
];

/**
 * Adobe RGB gamma value.
 */
const ADOBE_RGB_GAMMA = 2.19921875; // 563/256

/**
 * Adobe RGB uses simple gamma 2.2 (approximately 563/256).
 */
function adobeRgbToLinear(value: number): number {
  return Math.pow(value, ADOBE_RGB_GAMMA);
}

function linearToAdobeRgb(value: number): number {
  return Math.pow(value, 1 / ADOBE_RGB_GAMMA);
}

/**
 * Adobe RGB (1998) color space definition.
 */
export const adobeRgb: ColorSpaceDefinition = {
  name: "Adobe RGB (1998)",
  whitePoint: "D65",
  toXyz: ADOBE_RGB_TO_XYZ,
  fromXyz: XYZ_TO_ADOBE_RGB,
  toLinear: adobeRgbToLinear,
  fromLinear: linearToAdobeRgb,
};

