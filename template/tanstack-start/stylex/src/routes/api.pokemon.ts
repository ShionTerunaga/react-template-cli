import { createFileRoute } from "@tanstack/react-router";
import { proxyJson } from "@/services/server-proxy/proxy-json";
import { serverConfig } from "@/shared/config/config.server";

export const Route = createFileRoute("/api/pokemon")({
    server: {
        handlers: {
            GET: () => proxyJson(serverConfig.pokemonApiUrl),
        },
    },
});
