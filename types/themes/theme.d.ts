export {};

/* createTheme 主题类型声明、扩展 */
declare module "@mui/material/styles" {
    /* 自定义阴影 key 类型 */
    type ZLevel = "z1" | "z2" | "z4" | "z6" | "z8" | "z12" | "z16" | "z20" | "z24"; // -- 默认阴影
    type ZVariant = "" | "primary" | "secondary" | "success" | "warning" | "error"; // -- 扩展类型
    type ZKey = ZLevel | `${ZLevel}${ZVariant}`; // -- 合并 '默认阴影' 与 '扩展类型' 阴影的 key

    interface Theme {
        customShadows?: Record<ZKey, string>;
    }
}
