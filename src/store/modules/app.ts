import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";

// -- 异步 action
export const asyncUpdateNameAction = createAsyncThunk("async-update-name-action", async (_, {dispatch}) => {
    await new Promise((r) => setTimeout(() => r(""), 1000)); // -- 模拟数据请求
    dispatch(updateNameAction("AsyncName")); // -- 修改数据
});

const AppSlice = createSlice({
    // -- 方便开发工具调试
    name: "app",

    // -- 初始状态
    initialState: {
        name: "H",
    },

    // -- reducers - 修改 state 的 action 方法呢
    reducers: {
        updateNameAction(state, action: PayloadAction<string>) {
            state.name = action.payload;
        },
    },
});

// -- 导出 Actions
export const {updateNameAction} = AppSlice.actions;

// -- 导出 Reducer → 在根 store 中进行配置
export default AppSlice.reducer;
