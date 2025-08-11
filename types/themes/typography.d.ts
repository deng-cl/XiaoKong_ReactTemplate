export {};

import type React from "react";

declare module "@mui/material/styles" {
    interface TypographyVariants {
        customVariant?: React.CSSProperties;
    }
    interface TypographyVariantsOptions {
        customVariant?: React.CSSProperties;
    }
}

// -- Typography 组件提示
declare module "@mui/material/Typography" {
    interface TypographyPropsVariantOverrides {
        customVariant?: true;
    }
}
