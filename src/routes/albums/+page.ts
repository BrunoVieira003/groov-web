import { API_URL } from "$lib";
import { applyFilterToQuery } from "$lib/filters/listFilter";
import type { Album } from "$lib/types/album";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, url: pageUrl }) => {
    try {
        const url = applyFilterToQuery(`${API_URL}/albums`, pageUrl, "title")
        const response = await fetch(url)
        const data = await response.json() as { albums: Album[] }
        return data
    } catch (e) {
        console.log(e)
    }
}