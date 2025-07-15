import type {FC} from "react";
import {useLoaderData} from "react-router";

interface IProps {}

const HomeView: FC<IProps> = () => {
    const {name} = useLoaderData(); // -- 获取路由 loader 返回的数据

    return <h1>About: {name}</h1>;
};

export default HomeView;
