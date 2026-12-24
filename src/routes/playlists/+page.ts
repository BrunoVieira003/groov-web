import { API_URL } from "$lib";
import { applyFilterToQuery, applyParamToQuery } from "$lib/filters/listFilter";
import type { PlaylistSummary } from "$lib/types/playlist";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, url: pageUrl }) => {
    try {
        let url = applyFilterToQuery(`${API_URL}/playlists`, pageUrl, "title")
        url = applyParamToQuery(url, pageUrl, "userOnly")
        const response = await fetch(url, { credentials: 'include' })
        const data = await response.json() as { playlists: PlaylistSummary[] }
        return { playlists: data.playlists }
    } catch (e) {
        console.error(e)
    }
}