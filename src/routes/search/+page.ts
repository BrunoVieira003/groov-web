import { API_URL } from "$lib";
import type { AlbumSummary } from "$lib/types/album";
import type Artist from "$lib/types/artist";
import type { PlaylistSummary } from "$lib/types/playlist";
import type Song from "$lib/types/song";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, url }) => {
    const query = url.searchParams.get('q')
    try {
        const response = await fetch(`${API_URL}/search?q=${query}`, { credentials: 'include' })
        const data = await response.json() as { songs: Song[], artists: Artist[], albums: AlbumSummary[], playlists: PlaylistSummary[] }
        return { songs: data.songs, artists: data.artists, albums: data.albums, playlists: data.playlists }
    } catch (e) {
        console.log(e)
    }

}