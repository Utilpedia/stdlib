import type {
  ColorFormat,
  ColorValue,
  ConvertOptions,
  HexColor,
  HslColor,
  HslaColor,
  HsvColor,
  HsvaColor,
  RgbColor,
  RgbaColor,
  XyzColor,
  LabColor,
  LchColor,
  OklchColor,
  CmykColor,
  PantoneColor,
} from "./types.js";
import { hexToRgb, rgbToHex } from "./formats/hex.js";
import { rgbToHsl, hslToRgb } from "./formats/hsl.js";
import { rgbToHsv, hsvToRgb } from "./formats/hsv.js";
import { rgbToXyz, xyzToRgb } from "./formats/xyz.js";
import { xyzToLab, labToXyz } from "./formats/lab.js";
import { labToLch, lchToLab } from "./formats/lch.js";
import { xyzToOklch, oklchToXyz } from "./formats/oklch.js";
import { rgbToCmyk, cmykToRgb } from "./formats/cmyk.js";
import { pantoneToRgb } from "./formats/pantone.js";
import { withAlpha, stripAlpha } from "./formats/rgb.js";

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
export function convert(
  from: "hex",
  color: HexColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "hsl",
  options?: ConvertOptions
): HslColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "hsla",
  options?: ConvertOptions
): HslaColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "hsv",
  options?: ConvertOptions
): HsvColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "hsva",
  options?: ConvertOptions
): HsvaColor;
export function convert(
  from: "hex",
  color: HexColor,
  to: "xyz",
  options?: ConvertOptions
): XyzColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "hsl",
  options?: ConvertOptions
): HslColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "hsla",
  options?: ConvertOptions
): HslaColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "hsv",
  options?: ConvertOptions
): HsvColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "hsva",
  options?: ConvertOptions
): HsvaColor;
export function convert(
  from: "rgb",
  color: RgbColor,
  to: "xyz",
  options?: ConvertOptions
): XyzColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "hsla",
  options?: ConvertOptions
): HslaColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "hsl",
  options?: ConvertOptions
): HslColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "hsva",
  options?: ConvertOptions
): HsvaColor;
export function convert(
  from: "rgba",
  color: RgbaColor,
  to: "hsv",
  options?: ConvertOptions
): HsvColor;
export function convert(
  from: "hsl",
  color: HslColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "hsl",
  color: HslColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "hsl",
  color: HslColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "hsl",
  color: HslColor,
  to: "hsv",
  options?: ConvertOptions
): HsvColor;
export function convert(
  from: "hsla",
  color: HslaColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "hsla",
  color: HslaColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "hsla",
  color: HslaColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "hsla",
  color: HslaColor,
  to: "hsva",
  options?: ConvertOptions
): HsvaColor;
export function convert(
  from: "hsv",
  color: HsvColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "hsv",
  color: HsvColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "hsv",
  color: HsvColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "hsv",
  color: HsvColor,
  to: "hsl",
  options?: ConvertOptions
): HslColor;
export function convert(
  from: "hsva",
  color: HsvaColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "hsva",
  color: HsvaColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "hsva",
  color: HsvaColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "hsva",
  color: HsvaColor,
  to: "hsla",
  options?: ConvertOptions
): HslaColor;
export function convert(
  from: "xyz",
  color: XyzColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "xyz",
  color: XyzColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "hex",
  options?: ConvertOptions
): HexColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "rgb",
  options?: ConvertOptions
): RgbColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "rgba",
  options?: ConvertOptions
): RgbaColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "hsl",
  options?: ConvertOptions
): HslColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "hsla",
  options?: ConvertOptions
): HslaColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "lab",
  options?: ConvertOptions
): LabColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "lch",
  options?: ConvertOptions
): LchColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "oklch",
  options?: ConvertOptions
): OklchColor;
export function convert(
  from: "pantone",
  color: PantoneColor,
  to: "cmyk",
  options?: ConvertOptions
): CmykColor;
export function convert(
  from: ColorFormat,
  color: ColorValue,
  to: ColorFormat,
  options?: ConvertOptions
): ColorValue;
export function convert(
  from: ColorFormat,
  color: ColorValue,
  to: ColorFormat,
  options: ConvertOptions = {}
): ColorValue {
  const { fromSpace = "srgb", toSpace = "srgb" } = options;

  // If same format, return as-is
  if (from === to) {
    return color;
  }

  // Step 1: Convert input to RGB/RGBA (intermediate format)
  let rgb: RgbColor;
  let alpha: number = 1;

  switch (from) {
    case "hex": {
      const parsed = hexToRgb(color as HexColor);
      if (parsed.length === 4) {
        rgb = [parsed[0], parsed[1], parsed[2]];
        alpha = parsed[3];
      } else {
        rgb = parsed as RgbColor;
      }
      break;
    }
    case "rgb":
      rgb = color as RgbColor;
      break;
    case "rgba": {
      const rgba = color as RgbaColor;
      rgb = stripAlpha(rgba);
      alpha = rgba[3];
      break;
    }
    case "hsl":
      rgb = hslToRgb(color as HslColor);
      break;
    case "hsla": {
      const hsla = color as HslaColor;
      rgb = hslToRgb([hsla[0], hsla[1], hsla[2]]);
      alpha = hsla[3];
      break;
    }
    case "hsv":
      rgb = hsvToRgb(color as HsvColor);
      break;
    case "hsva": {
      const hsva = color as HsvaColor;
      rgb = hsvToRgb([hsva[0], hsva[1], hsva[2]]);
      alpha = hsva[3];
      break;
    }
    case "xyz":
      rgb = xyzToRgb(color as XyzColor, fromSpace);
      break;
    case "lab": {
      const xyz = labToXyz(color as LabColor);
      rgb = xyzToRgb(xyz, fromSpace);
      break;
    }
    case "lch": {
      const lab = lchToLab(color as LchColor);
      const xyz = labToXyz(lab);
      rgb = xyzToRgb(xyz, fromSpace);
      break;
    }
    case "oklch": {
      const xyz = oklchToXyz(color as OklchColor);
      rgb = xyzToRgb(xyz, fromSpace);
      break;
    }
    case "cmyk":
      rgb = cmykToRgb(color as CmykColor);
      break;
    case "pantone":
      rgb = pantoneToRgb(color as PantoneColor);
      break;
    default:
      throw new Error(`Unsupported source format: ${from}`);
  }

  // Track if input had alpha channel
  const inputHadAlpha =
    from === "rgba" || from === "hsla" || from === "hsva" ||
    (from === "hex" && typeof color === "string" && (color.length === 9 || color.length === 5));

  // Step 2: Convert RGB to target format
  switch (to) {
    case "hex":
      return inputHadAlpha || alpha < 1 ? rgbToHex(withAlpha(rgb, alpha)) : rgbToHex(rgb);
    case "rgb":
      return rgb;
    case "rgba":
      return withAlpha(rgb, alpha);
    case "hsl":
      return rgbToHsl(rgb);
    case "hsla":
      return [...rgbToHsl(rgb), alpha] as HslaColor;
    case "hsv":
      return rgbToHsv(rgb);
    case "hsva":
      return [...rgbToHsv(rgb), alpha] as HsvaColor;
    case "xyz":
      return rgbToXyz(rgb, toSpace);
    case "lab": {
      const xyz = rgbToXyz(rgb, toSpace);
      return xyzToLab(xyz);
    }
    case "lch": {
      const xyz = rgbToXyz(rgb, toSpace);
      const lab = xyzToLab(xyz);
      return labToLch(lab);
    }
    case "oklch": {
      const xyz = rgbToXyz(rgb, toSpace);
      return xyzToOklch(xyz);
    }
    case "cmyk":
      return rgbToCmyk(rgb);
    case "pantone":
      throw new Error(
        "Cannot convert to Pantone. Pantone is input-only (use pantoneToHex or pantoneToRgb directly)."
      );
    default:
      throw new Error(`Unsupported target format: ${to}`);
  }
}

