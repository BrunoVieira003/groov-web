<script lang="ts">
    import { API_URL } from "$lib";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import type { PlaylistSummary } from "$lib/types/playlist";

    interface PropsType{
        playlist: PlaylistSummary
    }

    let {playlist}: PropsType = $props()
</script>

<a href="/playlists/{playlist.id}" class="flex flex-col items-center justify-between p-4 rounded-md hover:bg-bg-hover">
    <img class="cover w-full rounded-lg mb-4" src="{API_URL}/playlists/{playlist.id}/cover" alt="artist_cover" {@attach fallbackImage}>
    <p class="line-clamp-2 text-heading w-full">{playlist.title}</p>
    <p class="line-clamp-2 text-legend text-sm w-full">by {playlist.owner?.name}</p>
</a>
