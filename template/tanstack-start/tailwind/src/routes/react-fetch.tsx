import { createFileRoute } from "@tanstack/react-router";
import ReactFetch from "@/pages/react-fetch/react-fetch";

export const Route = createFileRoute("/react-fetch")({
    component: ReactFetch,
});
