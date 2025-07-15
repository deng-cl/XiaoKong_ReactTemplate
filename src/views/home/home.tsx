import type {FC} from "react";
import {appShallowEqual, useAppDispatch, useAppSelector} from "@/store";
import {asyncUpdateNameAction, updateNameAction} from "@/store/modules/app";
import {NavLink} from "react-router";

interface IProps {}

const HomeView: FC<IProps> = () => {
    // -- 获取 App Store 中的 name 状态
    const {name} = useAppSelector(
        (state) => ({
            name: state.app.name,
        }),
        appShallowEqual
    );

    const dispatch = useAppDispatch();

    return (
        <div>
            <h1>HomeView: {name}</h1>
            <hr />
            {/* dispatch 修改 App Store 中的 name 状态 */}
            <button onClick={() => (name === "H" ? dispatch(updateNameAction("SH")) : dispatch(updateNameAction("H")))}>Toggle Name</button>
            {/* 异步 action 修改 App Store 中的 name 状态*/}
            <button onClick={() => dispatch(asyncUpdateNameAction())}>Async Update Name</button>
            {/* 跳转 about 页面 */}
            <NavLink to="/about">
                <button>To About Page</button>
            </NavLink>
        </div>
    );
};

export default HomeView;
