import {lazy} from "react";
import {createBrowserRouter, createHashRouter} from "react-router";
import HomeView from "@/views/home/home";

const router = createHashRouter([
    {
        path: "/",
        Component: HomeView,
    },
    {
        path: "/about",
        Component: lazy(() => import("@/views/about/about")),

        // -- <Form>、useFetcher、useSubmit 调用时,会自动重新验证页面上的所有 loader 数据(重新执行loader) - 可用于将数据修改之类的请求再 action 中进行处理 → 使其组件可以更专注与 UI 部分的处理
        async action({request}) {
            const formData = await request.formData(); // -- 返回表单所填写的数据(FormData 对象)
            console.log("About Action Request:", request, formData.get("title"));

            // -- 发起请求逻辑...

            return {ok: true};
        },

        // -- 数据请求逻辑可以写在此处 - 将请求结果数据返回给组件使用 → 使其组件可以更专注与 UI 部分的处理
        loader({params}) {
            console.log("About Loader");
            const {name = "DTitle"} = params;
            return {name};
        },

        // -- 默认情况下，所有路由在 action 执行后都会重新验证(重新执行 loader 函数)，可以通过此函数来控制是否需要重新执行 loader 函数(返回 false 将不会执行本次的 loader 函数)
        shouldRevalidate(args) {
            // -- args: 包含着 action 函数执行的一些信息,可根据此信息自行判断是否需要重新执行 loader 函数
            console.log("shouldRevalidate:", args);
            return true; // -- 是否需要重新验证(执行 loader 函数) - 默认: true
        },

        // -- lazy: 大多数属性可以进行懒加载导入，以减小初始捆绑包大小 → 一个函数返回对应动态导入的属性对象(如: { Component, loader, action }) → 此略: https://reactrouter.remix.org.cn/start/data/route-object#lazy
    },
]);

/** 理解点
 * ↑ action / loader: 通过 action 进行数据发起数据修改请求等,通过 loader 进行数据获取(执行 router 中的 <Form>、useFetcher、useSubmit 时)
 *
 * ↑ action / shouldRevalidate / loader:
 *  - action: 数据更新 → 在 shouldRevalidate 中的 args 参数中或者通过 useActionData hook 可以获取该返回值
 *  - loader: 数据加载 → 可以通过 useLoaderData hook 可以回去该返回值数据
 *  - shouldRevalidate: 当前数据更新后是否需要重新执行数据加载(默认重新执行数据加载)
 *
 * ↑ 通过此些 API 可以将页面或组件中的请求逻辑抽离出来,使其内部可以更专注与 UI 部分的处理
 */

export default router;
