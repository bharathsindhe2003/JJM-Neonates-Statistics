import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// Use the below code for github hosting also can be used for local hosting
export default defineConfig({
    base: "/JJM-Neonates-Statistics/",
    plugins: [react()],
    server: {
        host: "0.0.0.0",
        port: 3000,
    },
    build: {
        // The XLSX export dependency is lazy-loaded and intentionally kept in its own chunk.
        chunkSizeWarningLimit: 900,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (/[\\/]zrender[\\/]/.test(id)) return "zrender";
                    if (/[\\/]echarts[\\/]/.test(id)) return "echarts";
                    if (/[\\/](@mui|@emotion)[\\/]/.test(id)) return "mui";
                    if (/[\\/](firebase|@firebase)[\\/]/.test(id)) return "firebase";
                    if (/[\\/](react|react-dom|react-router|react-router-dom)[\\/]/.test(id)) return "react";
                },
            },
        },
    },
});

// For Godaddy Production also can be use for local hosting

// Use relative asset paths so the production build can be hosted from
// a domain root or subfolder on static hosting providers like GoDaddy.
// export default defineConfig({
//     base: "./",
//     plugins: [react()],
//     server: {
//         host: "0.0.0.0",
//         port: 3000,
//     },
//     build: {
//         rollupOptions: {
//             output: {
//                 manualChunks(id) {
//                     if (/[\\/]zrender[\\/]/.test(id)) return "zrender";
//                     if (/[\\/]echarts[\\/]/.test(id)) return "echarts";
//                     if (/[\\/](@mui|@emotion)[\\/]/.test(id)) return "mui";
//                     if (/[\\/](firebase|@firebase)[\\/]/.test(id)) return "firebase";
//                     if (/[\\/](react|react-dom|react-router|react-router-dom)[\\/]/.test(id)) return "react";
//                 },
//             },
//         },
//     },
// });
