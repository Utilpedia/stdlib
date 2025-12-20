import type { OklchColor, XyzColor, Matrix3x3 } from "../types.js";
import { multiplyMatrix3x3 } from "../utils/matrix.js";
import { normalizeHue } from "../utils/clamp.js";

/**
 * XYZ D65 to LMS matrix (for OKLAB).
 */
const XYZ_TO_LMS: Matrix3x3 = [
  [0.8189330101, 0.3618667424, -0.1288597137],
  [0.0329845436, 0.9293118715, 0.0361456387],
  [0.0482003018, 0.2643662691, 0.6338517070],
];

/**
 * LMS to OKLAB matrix.
 */
const LMS_TO_OKLAB: Matrix3x3 = [
  [0.2104542553, 0.7936177850, -0.0040720468],
  [1.9779984951, -2.4285922050, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.8086757660],
];

/**
 * OKLAB to LMS matrix.
 */
const OKLAB_TO_LMS: Matrix3x3 = [
  [1.0000000000, 0.3963377774, 0.2158037573],
  [1.0000000000, -0.1055613458, -0.0638541728],
  [1.0000000000, -0.0894841775, -1.2914855480],
];

/**
 * LMS to XYZ D65 matrix.
 */
const LMS_TO_XYZ: Matrix3x3 = [
  [1.2270138511, -0.5577999807, 0.2812561490],
  [-0.0405801784, 1.1122568696, -0.0716766787],
  [-0.0763812845, -0.4214819784, 1.5861632204],
];

/**
 * Convert CIE XYZ (D65) to OKLAB.
 */
export function xyzToOklab(xyz: XyzColor): [number, number, number] {
  // XYZ to LMS
  const lms = multiplyMatrix3x3(XYZ_TO_LMS, xyz);

  // Apply cube root
  const lms_ = [Math.cbrt(lms[0]), Math.cbrt(lms[1]), Math.cbrt(lms[2])] as [
    number,
    number,
    number,
  ];

  // LMS' to OKLAB
  return multiplyMatrix3x3(LMS_TO_OKLAB, lms_);
}

/**
 * Convert OKLAB to CIE XYZ (D65).
 */
export function oklabToXyz(lab: [number, number, number]): XyzColor {
  // OKLAB to LMS'
  const lms_ = multiplyMatrix3x3(OKLAB_TO_LMS, lab);

  // Cube the values
  const lms = [
    lms_[0] * lms_[0] * lms_[0],
    lms_[1] * lms_[1] * lms_[1],
    lms_[2] * lms_[2] * lms_[2],
  ] as [number, number, number];

  // LMS to XYZ
  return multiplyMatrix3x3(LMS_TO_XYZ, lms);
}

/**
 * Convert CIE XYZ (D65) to OKLCH.
 */
export function xyzToOklch(xyz: XyzColor): OklchColor {
  const [l, a, b] = xyzToOklab(xyz);

  // Calculate chroma
  const c = Math.sqrt(a * a + b * b);

  // Calculate hue (in degrees)
  let h = Math.atan2(b, a) * (180 / Math.PI);
  h = normalizeHue(h);

  // For achromatic colors, hue is undefined
  if (c < 0.0001) {
    return [l, 0, 0];
  }

  return [l, c, h];
}

/**
 * Convert OKLCH to CIE XYZ (D65).
 */
export function oklchToXyz(oklch: OklchColor): XyzColor {
  const [l, c, h] = oklch;

  // Convert to OKLAB
  const hRad = h * (Math.PI / 180);
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  return oklabToXyz([l, a, b]);
}

