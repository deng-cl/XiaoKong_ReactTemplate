import {configureStore} from "@reduxjs/toolkit";
import {shallowEqual, useDispatch, useSelector, type TypedUseSelectorHook} from "react-redux";
import appReducer from "./modules/app";

const store = configureStore({
    reducer: {
        app: appReducer,
    },
});

// ------ 对 redux toolkit 中的常用工具进行包装 - 强换 TS 类型提示
type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// ------ 对 useDispatch / useSelector hook 进行包装 - 强换 TS 类型提示 → 后续页面使用该包装的方法(以便可以有更好的类型提示)
const useAppDispatch: () => AppDispatch = useDispatch;
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
const appShallowEqual = shallowEqual; // -- 优化 selector (带有 memo)

// ------ 属性导出
export {store, useAppDispatch, useAppSelector, appShallowEqual};
export type {RootState, AppDispatch};
