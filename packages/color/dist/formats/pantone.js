import { hexToRgb } from "./hex.js";
/**
 * Lazy-loaded Pantone data and lookup maps.
 * Data is only loaded when first accessed, saving memory for apps that don't use Pantone.
 */
let _pantoneData = null;
let _pantoneByCode = null;
let _pantoneByName = null;
/**
 * Load Pantone data lazily.
 * @internal
 */
async function loadPantoneData() {
    if (_pantoneData)
        return _pantoneData;
    const module = await import("../lookups/pantone.json", {
        with: { type: "json" },
    });
    _pantoneData = module.default;
    return _pantoneData;
}
/**
 * Load Pantone data synchronously (uses require for Node.js compatibility).
 * @internal
 */
function loadPantoneDataSync() {
    if (_pantoneData)
        return _pantoneData;
    // Dynamic import with require for sync access
    // This works because the JSON is bundled with the package
    const data = require("../lookups/pantone.json");
    _pantoneData = data;
    return _pantoneData;
}
/**
 * Initialize lookup maps from Pantone data.
 * @internal
 */
function ensureLookupMaps() {
    if (_pantoneByCode && _pantoneByName)
        return;
    const data = loadPantoneDataSync();
    _pantoneByCode = new Map();
    _pantoneByName = new Map();
    for (const entry of data) {
        _pantoneByCode.set(entry.code.toUpperCase(), entry);
        _pantoneByName.set(entry.name.toUpperCase(), entry);
    }
}
/**
 * Look up a Pantone color by code (e.g., "19-3909 TCX").
 * Case-insensitive.
 *
 * @throws {Error} If the Pantone code is not found.
 */
export function getPantoneByCode(code) {
    ensureLookupMaps();
    const entry = _pantoneByCode.get(code.toUpperCase());
    if (!entry) {
        throw new Error(`Unknown Pantone code: ${code}`);
    }
    return entry;
}
/**
 * Look up a Pantone color by name (e.g., "Black Bean").
 * Case-insensitive.
 *
 * @throws {Error} If the Pantone name is not found.
 */
export function getPantoneByName(name) {
    ensureLookupMaps();
    const entry = _pantoneByName.get(name.toUpperCase());
    if (!entry) {
        throw new Error(`Unknown Pantone name: ${name}`);
    }
    return entry;
}
/**
 * Convert a Pantone code to HEX.
 *
 * @param code - Pantone code (e.g., "19-3909 TCX") or name (e.g., "Black Bean")
 * @returns HEX color string
 */
export function pantoneToHex(code) {
    ensureLookupMaps();
    // Try by code first, then by name
    let entry = _pantoneByCode.get(code.toUpperCase());
    if (!entry) {
        entry = _pantoneByName.get(code.toUpperCase());
    }
    if (!entry) {
        throw new Error(`Unknown Pantone color: ${code}`);
    }
    return entry.hex;
}
/**
 * Convert a Pantone code to RGB.
 *
 * @param code - Pantone code (e.g., "19-3909 TCX") or name (e.g., "Black Bean")
 * @returns RGB color array [R, G, B]
 */
export function pantoneToRgb(code) {
    const hex = pantoneToHex(code);
    return hexToRgb(hex);
}
/**
 * Get all available Pantone colors.
 * Note: This loads the full dataset into memory.
 */
export function getAllPantoneColors() {
    return loadPantoneDataSync();
}
/**
 * Search Pantone colors by partial name match.
 * Note: This performs a linear scan of all 20,970 colors.
 *
 * @param query - Partial name to search for
 * @returns Array of matching Pantone entries
 */
export function searchPantone(query) {
    const data = loadPantoneDataSync();
    const upperQuery = query.toUpperCase();
    return data.filter((entry) => entry.name.toUpperCase().includes(upperQuery) ||
        entry.code.toUpperCase().includes(upperQuery));
}
/**
 * Preload Pantone data asynchronously.
 * Call this at app startup if you know you'll need Pantone colors,
 * to avoid the sync load delay on first use.
 */
export async function preloadPantoneData() {
    await loadPantoneData();
    ensureLookupMaps();
}
//# sourceMappingURL=pantone.js.map