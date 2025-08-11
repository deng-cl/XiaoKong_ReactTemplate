import {createTheme, CssBaseline, StyledEngineProvider, ThemeProvider, type CssVarsThemeOptions, type ThemeOptions} from "@mui/material";

// -- Theme hook
import {usePaletteTheme} from "./config-hooks/usePalette";
import {useComponentsTheme} from "./config-hooks/useComponents";
import {useTypographyTheme} from "./config-hooks/useTypography";
import {useBreakPointsTheme} from "./config-hooks/useBreakPoints";
import useConfig from "@/hooks/useConfig";
import {useCustomShadows} from "./config-hooks/useCustomShadows";

// -- createTheme 类型（来自 createTheme 函数内部定义，只是纯 copy 出来用而已）
type CreateThemeType = Omit<ThemeOptions, "components"> &
    Pick<CssVarsThemeOptions, "defaultColorScheme" | "colorSchemes" | "components"> & {
        cssVariables?: boolean | Pick<CssVarsThemeOptions, "colorSchemeSelector" | "rootSelector" | "disableCssColorScheme" | "cssVarPrefix" | "shouldSkipGeneratingVar" | "nativeColor">;
    };

// -- 主
export default function ThemeCustomization({children}) {
    const {mode, spacing, borderRadius} = useConfig();

    // -- 主题颜色
    const {palette} = usePaletteTheme(mode);

    // -- 字体系列
    const typography = useTypographyTheme(palette);

    // -- 组件样式覆盖
    const components = useComponentsTheme(palette, borderRadius);

    // -- 断点配置
    const breakpoints = useBreakPointsTheme();

    // -- 自定义阴影
    const customShadows = useCustomShadows(palette, palette.grey[900]);

    // -- 主题配置整合
    const themeConfig = useMemo<CreateThemeType>(
        () => ({
            direction: "ltr",
            cssVariables: true, // -- CSS 变量注入
            spacing: spacing, // -- MaterialUI 建议页面中使用 theme.spacing(zoomFactor) 缩放因子 → 如: theme.spacing(2) === 2 * spacing
            palette,
            typography,
            components,
            breakpoints,
            customShadows,
        }),
        [palette, typography, components, breakpoints, customShadows]
    );

    // -- 创建主题
    const theme = createTheme(themeConfig);

    return (
        // -- StyledEngineProvider: https://mui.org.cn/material-ui/migration/v5-style-changes/#%E2%9C%85-adjust-css-injection-order
        <StyledEngineProvider injectFirst>
            {/* 
                noSsr: https://mui.com/material-ui/customization/dark-mode/#disable-double-rendering
            */}
            <ThemeProvider theme={theme} noSsr>
                {/* CssBaseline: https://mui.com/material-ui/react-css-baseline/ */}
                <CssBaseline enableColorScheme />
                {/* Main */}
                {children}
            </ThemeProvider>
        </StyledEngineProvider>
    );
}

/**
 * 模式修改: const { mode, setMode } = useColorScheme()
 * 变体样式: <Typography variant="h1">Test</Typography>
 * 断点判断: theme.breakpoints.[down|up|only|not|between]('breakName')
 * 容器查询: theme.containerQueries.[down|up|only|not|between]('size' | 'breakName') | theme.containerQueries('containerName').[down|up|only|not|between]('size' | 'breakName') → @container 容器查询文章: https://juejin.cn/post/7280847216658038821
 */
