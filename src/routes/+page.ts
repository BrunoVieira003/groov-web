import { API_URL } from "$lib";
import { applyFilterToQuery } from "$lib/filters/listFilter";
import type Song from "$lib/types/song";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, url: pageUrl }) => {
    try {
        const url = applyFilterToQuery(`${API_URL}/songs`, pageUrl, "title")
        const response = await fetch(url)
        const data = await response.json() as { songs: Song[] }
        return { songs: data.songs }
    } catch (e) {
        console.log(e)
    }

}