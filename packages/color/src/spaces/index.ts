import type { ColorSpace, ColorSpaceDefinition } from "../types.js";
import { srgb } from "./srgb.js";
import { displayP3 } from "./display-p3.js";
import { adobeRgb } from "./adobe-rgb.js";
import { prophotoRgb } from "./prophoto.js";

/**
 * Map of color space identifiers to their definitions.
 */
export const colorSpaces: Record<ColorSpace, ColorSpaceDefinition> = {
  srgb,
  "display-p3": displayP3,
  "adobe-rgb": adobeRgb,
  "prophoto-rgb": prophotoRgb,
};

/**
 * Get a color space definition by identifier.
 */
export function getColorSpace(space: ColorSpace): ColorSpaceDefinition {
  return colorSpaces[space];
}

export { srgb } from "./srgb.js";
export { displayP3 } from "./display-p3.js";
export { adobeRgb } from "./adobe-rgb.js";
export { prophotoRgb } from "./prophoto.js";

