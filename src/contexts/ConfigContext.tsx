import useLocalStorage from "@/hooks/useLocalStorage";
import type {PaletteMode} from "@mui/material";
import {createContext} from "react";

interface InitialState {
    mode: PaletteMode | undefined;
    spacing: number;
    borderRadius: number;
    setThemeMode: (mode: PaletteMode | undefined) => void;
    setSpacing: (spacing: number) => void;
    setBorderRadius: (radius: number) => void;
}

const initialState: InitialState = {
    mode: undefined,
    spacing: 8,
    borderRadius: 8,
    setThemeMode: () => {},
    setSpacing: () => {},
    setBorderRadius: () => {},
};

export const ConfigContext = createContext(initialState);

export function ConfigProvider({children}) {
    const [config, setConfig] = useLocalStorage("xiaokong-react-template-config", {
        mode: initialState.mode,
        spacing: initialState.spacing,
        borderRadius: initialState.borderRadius,
    });

    const mergeConfig = {
        ...config,
        setThemeMode(mode: PaletteMode | undefined) {
            _setConfigCommon("mode", mode);
        },
        setSpacing(spacing: number) {
            _setConfigCommon("spacing", spacing);
        },
        setBorderRadius(radius: number) {
            _setConfigCommon("borderRadius", radius);
        },
    };

    function _setConfigCommon(key: keyof InitialState, value: any) {
        const newConfig = {...config};
        newConfig[key] = value;
        setConfig({...newConfig});
    }

    return <ConfigContext.Provider value={mergeConfig}>{children}</ConfigContext.Provider>;
}
