import * as path from "node:path";

import {defineConfig} from "vite";

import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), tailwindcss()],
    resolve: {
        alias: {
            "@components": path.resolve(__dirname, "./src/components"),    
            "@utils": path.resolve(__dirname, "./src/utils"),    
            "@widgets": path.resolve(__dirname, "./src/widgets"),    
            "@style": path.resolve(__dirname, "./src/style.css")
        }
    }
});
