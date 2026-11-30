import { createFileRoute } from "@tanstack/react-router";
import { proxyJson } from "@/services/server-proxy/proxy-json";

export const Route = createFileRoute("/api/characters")({
    server: {
        handlers: {
            GET: () => proxyJson(process.env.API_KEY),
        },
    },
});
