export async function proxyJson(url: string | undefined): Promise<Response> {
    if (!url) {
        return Response.json({ message: "APIのURLが設定されていません。" }, { status: 500 });
    }

    const response = await fetch(url, { cache: "no-store" });
    const body = await response.arrayBuffer();

    return new Response(body, {
        status: response.status,
        headers: {
            "content-type": response.headers.get("content-type") ?? "application/json",
        },
    });
}
