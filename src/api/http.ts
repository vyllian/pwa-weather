function buildUrl(baseUrl: string, params: object): string {
    const urlObj = new URL(baseUrl);

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                urlObj.searchParams.append(key, value.toString());
            }
        });
    }
    return urlObj.toString();
}

export async function handleRequest(baseUrl: string, params: object) {
    const finalUrl = buildUrl(baseUrl, params);

    const response = await fetch(finalUrl, {method: "GET"})
        .catch((error) => {
            throw error;
        });

    if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error");
        throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    return response.json();
}