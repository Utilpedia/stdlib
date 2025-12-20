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
export function convert(from, color, to, options = {}) {
    const { fromSpace = "srgb", toSpace = "srgb" } = options;
    // If same format, return as-is
    if (from === to) {
        return color;
    }
    // Step 1: Convert input to RGB/RGBA (intermediate format)
    let rgb;
    let alpha = 1;
    switch (from) {
        case "hex": {
            const parsed = hexToRgb(color);
            if (parsed.length === 4) {
                rgb = [parsed[0], parsed[1], parsed[2]];
                alpha = parsed[3];
            }
            else {
                rgb = parsed;
            }
            break;
        }
        case "rgb":
            rgb = color;
            break;
        case "rgba": {
            const rgba = color;
            rgb = stripAlpha(rgba);
            alpha = rgba[3];
            break;
        }
        case "hsl":
            rgb = hslToRgb(color);
            break;
        case "hsla": {
            const hsla = color;
            rgb = hslToRgb([hsla[0], hsla[1], hsla[2]]);
            alpha = hsla[3];
            break;
        }
        case "hsv":
            rgb = hsvToRgb(color);
            break;
        case "hsva": {
            const hsva = color;
            rgb = hsvToRgb([hsva[0], hsva[1], hsva[2]]);
            alpha = hsva[3];
            break;
        }
        case "xyz":
            rgb = xyzToRgb(color, fromSpace);
            break;
        case "lab": {
            const xyz = labToXyz(color);
            rgb = xyzToRgb(xyz, fromSpace);
            break;
        }
        case "lch": {
            const lab = lchToLab(color);
            const xyz = labToXyz(lab);
            rgb = xyzToRgb(xyz, fromSpace);
            break;
        }
        case "oklch": {
            const xyz = oklchToXyz(color);
            rgb = xyzToRgb(xyz, fromSpace);
            break;
        }
        case "cmyk":
            rgb = cmykToRgb(color);
            break;
        case "pantone":
            rgb = pantoneToRgb(color);
            break;
        default:
            throw new Error(`Unsupported source format: ${from}`);
    }
    // Track if input had alpha channel
    const inputHadAlpha = from === "rgba" || from === "hsla" || from === "hsva" ||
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
            return [...rgbToHsl(rgb), alpha];
        case "hsv":
            return rgbToHsv(rgb);
        case "hsva":
            return [...rgbToHsv(rgb), alpha];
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
            throw new Error("Cannot convert to Pantone. Pantone is input-only (use pantoneToHex or pantoneToRgb directly).");
        default:
            throw new Error(`Unsupported target format: ${to}`);
    }
}
//# sourceMappingURL=convert.js.map