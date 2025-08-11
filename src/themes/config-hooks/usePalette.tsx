import {createTheme, type PaletteOptions} from "@mui/material";
import type {PaletteMode} from "node_modules/@mui/material";

// -- MUI 颜色版: https://mui.com/material-ui/customization/color/#color-palette
import {amber, blue, deepOrange, deepPurple, green, red} from "@mui/material/colors";

export function usePaletteTheme(mode: PaletteMode | undefined) {
    const palette: PaletteOptions = useMemo<PaletteOptions>(
        () => ({
            mode,
            primary: {
                main: blue[500],
            },
            secondary: {
                main: deepPurple[500],
            },
            success: {
                main: green["A400"],
            },
            error: {
                main: red[500],
            },
            warning: {
                main: amber["A100"],
            },
        }),
        [mode]
    );
    return createTheme({palette});
}
