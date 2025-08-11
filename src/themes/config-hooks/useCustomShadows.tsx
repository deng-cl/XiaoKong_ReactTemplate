import type {ZKey, ZLevel, ZVariant} from "@mui/material";
import {alpha, type Palette} from "@mui/material/styles";

// -- 自定义阴影主题
export function useCustomShadows(palette: Palette, color: string, opacity: number = 0.24) {
    const c_default = alpha(color, opacity);
    const c_primary = alpha(palette.primary.main, opacity);
    const c_secondary = alpha(palette.secondary.main, opacity);
    const c_success = alpha(palette.success.main, opacity);
    const c_warning = alpha(palette.warning.main, opacity);
    const c_error = alpha(palette.error.main, opacity);

    const shadows = useMemo<Record<ZKey, string>>(
        () => ({
            ...createSameShadowsCheck<"">(c_default),
            ...createSameShadowsCheck<"primary">(c_primary, "primary"),
            ...createSameShadowsCheck<"secondary">(c_secondary, "secondary"),
            ...createSameShadowsCheck<"success">(c_success, "success"),
            ...createSameShadowsCheck<"warning">(c_warning, "warning"),
            ...createSameShadowsCheck<"error">(c_error, "error"),
        }),
        [palette, color, opacity]
    );

    return shadows;
}

function createSameShadowsCheck<T extends ZVariant = "">(color, key: ZVariant = ""): Record<`${ZLevel}${T}`, string> {
    const shadowsCheck = {
        ["z1" + key]: `0 1px 2px 0 ${color}`,
        ["z2" + key]: `0 2px 4px 0 ${color}`,
        ["z4" + key]: `0 4px 8px 0 ${color}`,
        ["z6" + key]: `0 6px 12px 0 ${color}`,
        ["z8" + key]: `0 8px 16px 0 ${color}`,
        ["z12" + key]: `0 12px 24px 0 ${color}, 0 10px 20px 0 ${color}`,
        ["z16" + key]: `0 0 3px 0 ${color}, 0 14px 28px -5px ${color}`,
        ["z20" + key]: `0 0 3px 0 ${color}, 0 18px 36px -5px ${color}`,
        ["z24" + key]: `0 0 6px 0 ${color}, 0 21px 44px 0 ${color}`,
    } as Record<`${ZLevel}${T}`, string>;

    return shadowsCheck;
}
