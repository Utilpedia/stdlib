import type { ColorSpace, RgbColor, XyzColor } from "../types.js";
import { multiplyMatrix3x3 } from "../utils/matrix.js";
import { getColorSpace } from "../spaces/index.js";
import { clamp } from "../utils/clamp.js";

/**
 * Convert RGB (0-255) to CIE XYZ.
 * Goes through linear RGB using the color space's transfer function and matrix.
 */
export function rgbToXyz(
  rgb: RgbColor,
  space: ColorSpace = "srgb"
): XyzColor {
  const spaceDefinition = getColorSpace(space);

  // Normalize to 0-1 and convert to linear
  const linearR = spaceDefinition.toLinear(rgb[0] / 255);
  const linearG = spaceDefinition.toLinear(rgb[1] / 255);
  const linearB = spaceDefinition.toLinear(rgb[2] / 255);

  // Apply RGB to XYZ matrix
  const xyz = multiplyMatrix3x3(spaceDefinition.toXyz, [
    linearR,
    linearG,
    linearB,
  ]);

  return xyz;
}

/**
 * Convert CIE XYZ to RGB (0-255).
 * Uses the color space's matrix and transfer function.
 */
export function xyzToRgb(
  xyz: XyzColor,
  space: ColorSpace = "srgb"
): RgbColor {
  const spaceDefinition = getColorSpace(space);

  // Apply XYZ to RGB matrix
  const linearRgb = multiplyMatrix3x3(spaceDefinition.fromXyz, xyz);

  // Apply transfer function and scale to 0-255
  const r = Math.round(clamp(spaceDefinition.fromLinear(linearRgb[0]) * 255, 0, 255));
  const g = Math.round(clamp(spaceDefinition.fromLinear(linearRgb[1]) * 255, 0, 255));
  const b = Math.round(clamp(spaceDefinition.fromLinear(linearRgb[2]) * 255, 0, 255));

  return [r, g, b];
}

/**
 * D65 white point reference values.
 */
export const D65_WHITE: XyzColor = [0.95047, 1.0, 1.08883];

/**
 * D50 white point reference values.
 */
export const D50_WHITE: XyzColor = [0.96422, 1.0, 0.82521];

