import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [react(), vanillaExtractPlugin()],
    test: {
        environment: "jsdom",
        coverage: {
            provider: "v8",
        },
    },
});
