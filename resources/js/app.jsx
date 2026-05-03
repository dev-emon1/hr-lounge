import "./bootstrap";
import "../css/app.css";

import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";


const appName = import.meta.env.VITE_APP_NAME || "HR LOUNGE: A Complete Hr Software";
// const appName = import.meta.env.VITE_APP_NAME ;

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    // title: (title) => title ,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    // progress: {
    //     color: "#4B5563",
    //    // color: "#434c0c",
    // },
    progress:false,
});
