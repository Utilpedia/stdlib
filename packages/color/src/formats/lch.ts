import type { LabColor, LchColor } from "../types.js";
import { normalizeHue } from "../utils/clamp.js";

/**
 * Convert CIE LAB to CIE LCH (cylindrical LAB).
 * L is unchanged, C is chroma (distance from center), H is hue angle.
 */
export function labToLch(lab: LabColor): LchColor {
  const l = lab[0];
  const a = lab[1];
  const b = lab[2];

  // Calculate chroma
  const c = Math.sqrt(a * a + b * b);

  // Calculate hue (in degrees)
  let h = Math.atan2(b, a) * (180 / Math.PI);
  h = normalizeHue(h);

  // For achromatic colors (very small chroma), hue is undefined
  // We set it to 0 for consistency
  if (c < 0.0001) {
    return [l, 0, 0];
  }

  return [l, c, h];
}

/**
 * Convert CIE LCH to CIE LAB.
 */
export function lchToLab(lch: LchColor): LabColor {
  const l = lch[0];
  const c = lch[1];
  const h = lch[2];

  // Convert hue to radians
  const hRad = h * (Math.PI / 180);

  // Calculate a and b from polar coordinates
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  return [l, a, b];
}

