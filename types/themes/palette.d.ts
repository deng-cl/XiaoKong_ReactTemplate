export {};

declare module "@mui/material/styles" {
    // -- Palette 配置属性
    interface Palette {
        custom?: Palette["primary"];
    }
    interface PaletteOptions {
        custom?: PaletteOptions["primary"];
    }

    // -- Palette 配置属性中新增颜色 Key
    interface PaletteColor {
        customPrimary?: string;
    }
    interface SimplePaletteColorOptions {
        customPrimary?: string;
    }
}

// -- Palette 组件中的提示
declare module "@mui/material/Button" {
    interface ButtonPropsColorOverrides {
        custom?: true;
    }
}
