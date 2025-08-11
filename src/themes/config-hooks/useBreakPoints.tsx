import type {BreakpointsOptions} from "@mui/material";

export function useBreakPointsTheme() {
    const breakpoints = useMemo<BreakpointsOptions>(
        () => ({
            values: {
                mobile: 0,
                tablet: 640,
                laptop: 1024,
                desktop: 1200,
            },
        }),
        []
    );
    return breakpoints;
}
