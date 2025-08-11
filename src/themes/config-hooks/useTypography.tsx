import type {Palette, TypographyVariantsOptions, TypographyVariant, TypographyStyle} from "@mui/material";
import type {FontStyle} from "node_modules/@mui/material/styles/createTypography";

// -- 默认变体类型
type _TypographyVariant = Record<TypographyVariant, TypographyStyle>;

export function useTypographyTheme(palette: Palette) {
    // -- 字体样式配置
    const typographyFontStyle: Partial<FontStyle> = {
        fontFamily: "Roboto",
        fontSize: 14,
    };

    // -- 配置默认变体（覆盖配置）
    const typographyVariants: Partial<_TypographyVariant> = {};

    const typography = useMemo<TypographyVariantsOptions | ((palette: Palette) => TypographyVariantsOptions) | undefined>(
        () => ({
            /* 字体样式配置 */
            ...typographyFontStyle,

            /* 配置默认变体 */
            ...typographyVariants,

            /* 自定义变体配置 -- */
            customVariant: {
                color: "orange",
            },
        }),
        []
    );
    return typography;
}
