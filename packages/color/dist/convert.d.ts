import type { ColorFormat, ColorValue, ConvertOptions, HexColor, HslColor, HslaColor, HsvColor, HsvaColor, RgbColor, RgbaColor, XyzColor, LabColor, LchColor, OklchColor, CmykColor, PantoneColor } from "./types.js";
/**
 * Convert a color from one format to another.
 *
 * @param from - The source color format
 * @param color - The color value in the source format
 * @param to - The target color format
 * @param options - Conversion options (color space, etc.)
 * @returns The color in the target format
 *
 * @example
 * ```ts
 * // HEX to RGB
 * convert('hex', '#ff8000', 'rgb');  // [255, 128, 0]
 *
 * // RGB to HSL
 * convert('rgb', [255, 128, 0], 'hsl');  // [30, 100, 50]
 *
 * // With alpha
 * convert('rgba', [255, 128, 0, 0.5], 'hsla');  // [30, 100, 50, 0.5]
 * ```
 */
export declare function convert(from: "hex", color: HexColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "hex", color: HexColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "hex", color: HexColor, to: "hsl", options?: ConvertOptions): HslColor;
export declare function convert(from: "hex", color: HexColor, to: "hsla", options?: ConvertOptions): HslaColor;
export declare function convert(from: "hex", color: HexColor, to: "hsv", options?: ConvertOptions): HsvColor;
export declare function convert(from: "hex", color: HexColor, to: "hsva", options?: ConvertOptions): HsvaColor;
export declare function convert(from: "hex", color: HexColor, to: "xyz", options?: ConvertOptions): XyzColor;
export declare function convert(from: "rgb", color: RgbColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "rgb", color: RgbColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "rgb", color: RgbColor, to: "hsl", options?: ConvertOptions): HslColor;
export declare function convert(from: "rgb", color: RgbColor, to: "hsla", options?: ConvertOptions): HslaColor;
export declare function convert(from: "rgb", color: RgbColor, to: "hsv", options?: ConvertOptions): HsvColor;
export declare function convert(from: "rgb", color: RgbColor, to: "hsva", options?: ConvertOptions): HsvaColor;
export declare function convert(from: "rgb", color: RgbColor, to: "xyz", options?: ConvertOptions): XyzColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "hsla", options?: ConvertOptions): HslaColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "hsl", options?: ConvertOptions): HslColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "hsva", options?: ConvertOptions): HsvaColor;
export declare function convert(from: "rgba", color: RgbaColor, to: "hsv", options?: ConvertOptions): HsvColor;
export declare function convert(from: "hsl", color: HslColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "hsl", color: HslColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "hsl", color: HslColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "hsl", color: HslColor, to: "hsv", options?: ConvertOptions): HsvColor;
export declare function convert(from: "hsla", color: HslaColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "hsla", color: HslaColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "hsla", color: HslaColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "hsla", color: HslaColor, to: "hsva", options?: ConvertOptions): HsvaColor;
export declare function convert(from: "hsv", color: HsvColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "hsv", color: HsvColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "hsv", color: HsvColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "hsv", color: HsvColor, to: "hsl", options?: ConvertOptions): HslColor;
export declare function convert(from: "hsva", color: HsvaColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "hsva", color: HsvaColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "hsva", color: HsvaColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "hsva", color: HsvaColor, to: "hsla", options?: ConvertOptions): HslaColor;
export declare function convert(from: "xyz", color: XyzColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "xyz", color: XyzColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "hex", options?: ConvertOptions): HexColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "rgb", options?: ConvertOptions): RgbColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "rgba", options?: ConvertOptions): RgbaColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "hsl", options?: ConvertOptions): HslColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "hsla", options?: ConvertOptions): HslaColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "lab", options?: ConvertOptions): LabColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "lch", options?: ConvertOptions): LchColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "oklch", options?: ConvertOptions): OklchColor;
export declare function convert(from: "pantone", color: PantoneColor, to: "cmyk", options?: ConvertOptions): CmykColor;
export declare function convert(from: ColorFormat, color: ColorValue, to: ColorFormat, options?: ConvertOptions): ColorValue;
//# sourceMappingURL=convert.d.ts.map