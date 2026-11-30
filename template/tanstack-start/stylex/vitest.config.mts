import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import stylex from "@stylexjs/unplugin";

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [stylex.vite({ dev: true, runtimeInjection: true }), react()],
    test: {
        environment: "jsdom",
        coverage: {
            provider: "v8",
        },
    },
});
