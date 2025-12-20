/**
 * Supported color format identifiers.
 */
export type ColorFormat = "hex" | "rgb" | "rgba" | "hsl" | "hsla" | "hsv" | "hsva" | "lab" | "lch" | "oklch" | "xyz" | "cmyk" | "pantone";
/**
 * Pantone color identifier (code or name).
 * Examples: "19-3909 TCX", "Black Bean"
 */
export type PantoneColor = string;
/**
 * Supported color space identifiers.
 */
export type ColorSpace = "srgb" | "display-p3" | "adobe-rgb" | "prophoto-rgb";
/**
 * HEX color string (e.g., "#ff8000", "#f80", "#ff8000ff").
 */
export type HexColor = string;
/**
 * RGB color as [R, G, B] where each component is 0-255.
 */
export type RgbColor = [r: number, g: number, b: number];
/**
 * RGBA color as [R, G, B, A] where RGB is 0-255 and A is 0-1.
 */
export type RgbaColor = [r: number, g: number, b: number, a: number];
/**
 * HSL color as [H, S, L] where H is 0-360 and S, L are 0-100.
 */
export type HslColor = [h: number, s: number, l: number];
/**
 * HSLA color as [H, S, L, A] where H is 0-360, S, L are 0-100, and A is 0-1.
 */
export type HslaColor = [h: number, s: number, l: number, a: number];
/**
 * HSV color as [H, S, V] where H is 0-360 and S, V are 0-100.
 */
export type HsvColor = [h: number, s: number, v: number];
/**
 * HSVA color as [H, S, V, A] where H is 0-360, S, V are 0-100, and A is 0-1.
 */
export type HsvaColor = [h: number, s: number, v: number, a: number];
/**
 * CIE LAB color as [L, a, b] where L is 0-100, a and b are typically -128 to 127.
 */
export type LabColor = [l: number, a: number, b: number];
/**
 * CIE LCH color as [L, C, H] where L is 0-100, C is 0-~150, H is 0-360.
 */
export type LchColor = [l: number, c: number, h: number];
/**
 * OKLCH color as [L, C, H] where L is 0-1, C is 0-~0.4, H is 0-360.
 */
export type OklchColor = [l: number, c: number, h: number];
/**
 * CIE XYZ color as [X, Y, Z] (normalized, Y=1 for white).
 */
export type XyzColor = [x: number, y: number, z: number];
/**
 * CMYK color as [C, M, Y, K] where each component is 0-100.
 */
export type CmykColor = [c: number, m: number, y: number, k: number];
/**
 * Union of all color value types.
 */
export type ColorValue = HexColor | RgbColor | RgbaColor | HslColor | HslaColor | HsvColor | HsvaColor | LabColor | LchColor | OklchColor | XyzColor | CmykColor | PantoneColor;
/**
 * Options for color conversion.
 */
export interface ConvertOptions {
    /**
     * Source color space (for RGB-based inputs).
     * @default "srgb"
     */
    fromSpace?: ColorSpace;
    /**
     * Target color space (for RGB-based outputs).
     * @default "srgb"
     */
    toSpace?: ColorSpace;
}
/**
 * 3x3 matrix for color space transformations.
 */
export type Matrix3x3 = [
    [
        number,
        number,
        number
    ],
    [
        number,
        number,
        number
    ],
    [
        number,
        number,
        number
    ]
];
/**
 * Definition of a color space.
 */
export interface ColorSpaceDefinition {
    /** Human-readable name */
    name: string;
    /** White point illuminant */
    whitePoint: "D65" | "D50";
    /** Matrix to convert from linear RGB to XYZ */
    toXyz: Matrix3x3;
    /** Matrix to convert from XYZ to linear RGB */
    fromXyz: Matrix3x3;
    /** Transfer function from gamma-encoded to linear */
    toLinear: (value: number) => number;
    /** Transfer function from linear to gamma-encoded */
    fromLinear: (value: number) => number;
}
//# sourceMappingURL=types.d.ts.map