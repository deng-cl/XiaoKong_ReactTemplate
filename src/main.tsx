import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {RouterProvider} from "react-router";
import router from "./router/index.tsx";
import {Provider} from "react-redux";
import {store} from "./store/index.ts";
import ThemeCustomization from "./themes/index.tsx";
import "@/styles/index.scss";

// google-fonts
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            <ThemeCustomization>
                <RouterProvider router={router}></RouterProvider>
            </ThemeCustomization>
        </Provider>
    </StrictMode>
);
