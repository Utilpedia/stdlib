import type { ColorSpace, ColorSpaceDefinition } from "../types.js";
/**
 * Map of color space identifiers to their definitions.
 */
export declare const colorSpaces: Record<ColorSpace, ColorSpaceDefinition>;
/**
 * Get a color space definition by identifier.
 */
export declare function getColorSpace(space: ColorSpace): ColorSpaceDefinition;
export { srgb } from "./srgb.js";
export { displayP3 } from "./display-p3.js";
export { adobeRgb } from "./adobe-rgb.js";
export { prophotoRgb } from "./prophoto.js";
//# sourceMappingURL=index.d.ts.map