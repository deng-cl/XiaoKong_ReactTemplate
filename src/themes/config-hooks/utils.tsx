import type {ZKey, ZIndex, TypographyVariant, PaletteColorOptions} from "@mui/material";
import type {PaletteOptions} from "node_modules/@mui/material";

/**
 * 获取 MUI 主题 Palette CSS 变量
 * @param key
 * @returns
 */
export function usingMuiCSSVar_Palette(key: PaletteFlats) {
    return usingMuiCSSVar(key, "palette");
}

/**
 * 获取 MUI 主题 Font CSS 变量
 * @param key
 * @returns
 */
export function usingMuiCSSVar_Font(key: TypographyVariant) {
    return usingMuiCSSVar(key, "font");
}

/**
 * 获取 MUI 主题 Shadows CSS 变量
 * @param CustomShadows
 * @returns
 * @key 1-24
 */
type Numbers1To24 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24;
export function usingMuiCSSVar_Shadows(key: Numbers1To24) {
    return usingMuiCSSVar(key, "shadows");
}

/**
 * 获取 MUI 主题 CustomShadows CSS 变量
 * @param CustomShadows
 * @returns
 */
export function usingMuiCSSVar_CustomShadows(key: ZKey) {
    return usingMuiCSSVar(key, "custom-shadows");
}

/**
 * 获取 MUI 主题 ZIndex CSS 变量
 * @param ZIndex
 * @returns
 */
export function usingMuiCSSVar_ZIndex(key: ZIndex) {
    return usingMuiCSSVar(key, "zIndex");
}

/**
 * 使用 MUI Theme 主题 CSS 变量便携工具方法
 * @param key
 * @param themeType
 * @example style={{ color: usingMuiCSSVar("primary-main") }}
 */
export function usingMuiCSSVar(key, themeProp: "palette" | "font" | "shadows" | "custom-shadows" | "zIndex" = "palette") {
    return `var(--mui-${themeProp}-${key})`;
}

/* ---------------------------- ↓ Palette 扁平化类型处理 ↓ ---------------------------- */
/**
 * 扁平化 PaletteOptions 类型 → 使其可以有对应的 'primary-main' 等提示
 * @type PaletteFlats
 * @example const primaryMain: PaletteFlats = 'primary-main' ← 有对应的提示
 */
type DotPath<T> = T extends object
    ? {
          [K in keyof T & string]: T[K] extends object ? `${K}` | `${K}.${DotPath<T[K]>}` : K;
      }[keyof T & string]
    : never;
type PalettePropKey = DotPath<PaletteOptions>;
type PalettePropKey_Value = DotPath<PaletteColorOptions>;
type PaletteFlats = `${PalettePropKey}-${PalettePropKey_Value}`;
