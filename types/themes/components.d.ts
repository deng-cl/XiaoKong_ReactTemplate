export {};

// -- MuiButton 组件类型扩展
declare module "@mui/material/Button" {
    interface ButtonPropsVariantOverrides {
        newVariant: true; // -- 自定义 Button 组件变体
    }
}
