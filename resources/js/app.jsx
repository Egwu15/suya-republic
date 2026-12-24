import "../css/app.css";
import "../css/suya-site.css";
// import "../css/main.css";
import "./bootstrap";

import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { createRoot } from "react-dom/client";
const appName = "Suya Republick";

createInertiaApp({
    title: (title) => (title ? `${title} · ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(

            <App {...props} />

        );
    },
    progress: {
        color: "#4B5563",
    },
});

import "bootstrap/dist/css/bootstrap.min.css";

