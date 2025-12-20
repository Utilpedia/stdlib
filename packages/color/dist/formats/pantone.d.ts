import type { HexColor, RgbColor } from "../types.js";
/**
 * Pantone color entry from lookup table.
 */
export interface PantoneEntry {
    code: string;
    hex: string;
    name: string;
}
/**
 * Look up a Pantone color by code (e.g., "19-3909 TCX").
 * Case-insensitive.
 *
 * @throws {Error} If the Pantone code is not found.
 */
export declare function getPantoneByCode(code: string): PantoneEntry;
/**
 * Look up a Pantone color by name (e.g., "Black Bean").
 * Case-insensitive.
 *
 * @throws {Error} If the Pantone name is not found.
 */
export declare function getPantoneByName(name: string): PantoneEntry;
/**
 * Convert a Pantone code to HEX.
 *
 * @param code - Pantone code (e.g., "19-3909 TCX") or name (e.g., "Black Bean")
 * @returns HEX color string
 */
export declare function pantoneToHex(code: string): HexColor;
/**
 * Convert a Pantone code to RGB.
 *
 * @param code - Pantone code (e.g., "19-3909 TCX") or name (e.g., "Black Bean")
 * @returns RGB color array [R, G, B]
 */
export declare function pantoneToRgb(code: string): RgbColor;
/**
 * Get all available Pantone colors.
 * Note: This loads the full dataset into memory.
 */
export declare function getAllPantoneColors(): PantoneEntry[];
/**
 * Search Pantone colors by partial name match.
 * Note: This performs a linear scan of all 20,970 colors.
 *
 * @param query - Partial name to search for
 * @returns Array of matching Pantone entries
 */
export declare function searchPantone(query: string): PantoneEntry[];
/**
 * Preload Pantone data asynchronously.
 * Call this at app startup if you know you'll need Pantone colors,
 * to avoid the sync load delay on first use.
 */
export declare function preloadPantoneData(): Promise<void>;
//# sourceMappingURL=pantone.d.ts.map