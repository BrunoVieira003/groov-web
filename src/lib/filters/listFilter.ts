export const FILTER_PARAM = "filter"

export function applyFilterToQuery(endpoint: string, pageUrl: URL, apiParam: "title" | "name"): URL {
    const apiUrl = new URL(endpoint)
    const text = pageUrl.searchParams.get(FILTER_PARAM)?.trim()
    if (text) apiUrl.searchParams.set(apiParam, text)
    return apiUrl
}

export function applyParamToQuery(endpoint: URL, pageUrl: URL, param: string): URL {
    const apiUrl = new URL(endpoint)
    const text = pageUrl.searchParams.get(param)?.trim()
    if (text) apiUrl.searchParams.set(param, text)
    return apiUrl
}