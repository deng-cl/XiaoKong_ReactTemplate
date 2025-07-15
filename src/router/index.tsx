import {lazy} from "react";
import {createBrowserRouter} from "react-router";
import HomeView from "@/views/home/home";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeView,
    },
    {
        path: "/about",
        Component: lazy(() => import("@/views/about/about")),
        loader({params}) {
            const {name = "DTitle"} = params;
            return {name};
        },
    },
]);

export default router;
