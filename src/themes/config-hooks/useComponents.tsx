import type {Components, CssVarsTheme, Palette, PaletteOptions, Theme} from "@mui/material";
import {red} from "@mui/material/colors";

export function useComponentsTheme(palette: Palette, borderRadius: number) {
    const components = useMemo<Components<Omit<Theme, "components" | "palette"> & CssVarsTheme>>(
        () => ({
            MuiTypography: {},
            MuiButton: {
                /* 1. 组件默认 props */
                defaultProps: {
                    size: "small",
                },

                /* 2. 组件默认样式覆盖 */
                styleOverrides: {
                    root: {
                        /* 2.1 More CSS 样式 */

                        /* 2.2 组件变体样式 → 如果在 style 中配置 Button 组件 contained 的样式 */
                        variants: [
                            {
                                props: {variant: "contained"}, // -- 2.2.1 修改组件默认变体样式
                                style: {},
                            },
                            {
                                props: {variant: "newVariant"}, // -- 2.2.2 自定义组件变体
                                style: {
                                    background: palette.secondary.main,
                                    color: "white",
                                },
                            },
                        ],
                    },
                    /* 2.3 实验性语法: 使用 sx 快捷方式 */
                    // root: ({theme}) => theme.unstable_sx({
                    //     py: theme.spacing
                    // })
                },
            },
        }),
        []
    );
    return components;
}
