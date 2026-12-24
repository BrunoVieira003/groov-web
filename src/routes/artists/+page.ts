import { API_URL } from "$lib";
import { applyFilterToQuery } from "$lib/filters/listFilter";
import type Artist from "$lib/types/artist";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, url: pageUrl }) => {
    try {
        const url = applyFilterToQuery(`${API_URL}/artists`, pageUrl, "name")
        console.log(url.toString())
        const response = await fetch(url)
        const data = await response.json() as { artists: Artist[] }
        return { artists: data.artists }
    } catch (e) {
        console.error(e)
    }

}