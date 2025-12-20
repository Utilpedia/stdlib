import type { Matrix3x3, XyzColor } from "../types.js";
import { multiplyMatrix3x3, multiplyMatrices3x3 } from "./matrix.js";
import { D65_WHITE, D50_WHITE } from "../formats/xyz.js";

/**
 * Bradford cone response matrix.
 * Converts XYZ to Bradford LMS cone response.
 */
const BRADFORD_MATRIX: Matrix3x3 = [
  [0.8951, 0.2664, -0.1614],
  [-0.7502, 1.7135, 0.0367],
  [0.0389, -0.0685, 1.0296],
];

/**
 * Inverse Bradford cone response matrix.
 * Converts Bradford LMS back to XYZ.
 */
const BRADFORD_INVERSE: Matrix3x3 = [
  [0.9869929, -0.1470543, 0.1599627],
  [0.4323053, 0.5183603, 0.0492912],
  [-0.0085287, 0.0400428, 0.9684867],
];

/**
 * Precomputed D65 to D50 chromatic adaptation matrix.
 */
export const D65_TO_D50: Matrix3x3 = (() => {
  // Get cone responses for source and destination white points
  const srcCone = multiplyMatrix3x3(BRADFORD_MATRIX, D65_WHITE);
  const dstCone = multiplyMatrix3x3(BRADFORD_MATRIX, D50_WHITE);

  // Diagonal scaling matrix
  const scale: Matrix3x3 = [
    [dstCone[0] / srcCone[0], 0, 0],
    [0, dstCone[1] / srcCone[1], 0],
    [0, 0, dstCone[2] / srcCone[2]],
  ];

  // Combine: BRADFORD_INVERSE * scale * BRADFORD_MATRIX
  return multiplyMatrices3x3(
    BRADFORD_INVERSE,
    multiplyMatrices3x3(scale, BRADFORD_MATRIX)
  );
})();

/**
 * Precomputed D50 to D65 chromatic adaptation matrix.
 */
export const D50_TO_D65: Matrix3x3 = (() => {
  // Get cone responses for source and destination white points
  const srcCone = multiplyMatrix3x3(BRADFORD_MATRIX, D50_WHITE);
  const dstCone = multiplyMatrix3x3(BRADFORD_MATRIX, D65_WHITE);

  // Diagonal scaling matrix
  const scale: Matrix3x3 = [
    [dstCone[0] / srcCone[0], 0, 0],
    [0, dstCone[1] / srcCone[1], 0],
    [0, 0, dstCone[2] / srcCone[2]],
  ];

  // Combine: BRADFORD_INVERSE * scale * BRADFORD_MATRIX
  return multiplyMatrices3x3(
    BRADFORD_INVERSE,
    multiplyMatrices3x3(scale, BRADFORD_MATRIX)
  );
})();

/**
 * Adapt XYZ color from D65 to D50 illuminant using Bradford transform.
 */
export function adaptD65toD50(xyz: XyzColor): XyzColor {
  return multiplyMatrix3x3(D65_TO_D50, xyz);
}

/**
 * Adapt XYZ color from D50 to D65 illuminant using Bradford transform.
 */
export function adaptD50toD65(xyz: XyzColor): XyzColor {
  return multiplyMatrix3x3(D50_TO_D65, xyz);
}

