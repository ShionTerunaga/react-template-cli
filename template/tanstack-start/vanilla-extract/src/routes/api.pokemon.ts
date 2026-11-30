import { createFileRoute } from "@tanstack/react-router";
import { proxyJson } from "@/services/server-proxy/proxy-json";

export const Route = createFileRoute("/api/pokemon")({
    server: {
        handlers: {
            GET: () => proxyJson(process.env.POKEMON_API_URL),
        },
    },
});
