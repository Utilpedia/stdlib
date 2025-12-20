import type { LabColor, XyzColor } from "../types.js";
import { D65_WHITE } from "./xyz.js";

/**
 * CIE LAB epsilon constant.
 */
const EPSILON = 216 / 24389; // 0.008856

/**
 * CIE LAB kappa constant.
 */
const KAPPA = 24389 / 27; // 903.3

/**
 * Convert CIE XYZ to CIE LAB (D65 illuminant).
 */
export function xyzToLab(xyz: XyzColor): LabColor {
  // Normalize by D65 white point
  const x = xyz[0] / D65_WHITE[0];
  const y = xyz[1] / D65_WHITE[1];
  const z = xyz[2] / D65_WHITE[2];

  // Apply f function
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  // Calculate L*, a*, b*
  const l = 116 * fy - 16;
  const a = 500 * (fx - fy);
  const b = 200 * (fy - fz);

  return [l, a, b];
}

/**
 * Convert CIE LAB to CIE XYZ (D65 illuminant).
 */
export function labToXyz(lab: LabColor): XyzColor {
  const l = lab[0];
  const a = lab[1];
  const b = lab[2];

  // Calculate intermediate values
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;

  // Apply inverse f function
  const x = fInverse(fx) * D65_WHITE[0];
  const y = fInverse(fy) * D65_WHITE[1];
  const z = fInverse(fz) * D65_WHITE[2];

  return [x, y, z];
}

/**
 * CIE LAB f function.
 */
function f(t: number): number {
  if (t > EPSILON) {
    return Math.cbrt(t);
  }
  return (KAPPA * t + 16) / 116;
}

/**
 * CIE LAB inverse f function.
 */
function fInverse(t: number): number {
  const t3 = t * t * t;
  if (t3 > EPSILON) {
    return t3;
  }
  return (116 * t - 16) / KAPPA;
}

