<script lang="ts">
    import { API_URL } from "$lib";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import type { ArtistSummary } from "$lib/types/artist";

    interface PropsType{
        artist: ArtistSummary
    }

    let {artist}: PropsType = $props()
</script>

<a href="/artists/{artist.id}" class="flex flex-col items-center justify-between p-4 gap-4 rounded-md hover:bg-bg-hover">
    <img class="cover w-full rounded-full" src="{API_URL}/artists/{artist.id}/cover" alt="artist_cover" {@attach fallbackImage}>
    <p class="line-clamp-2 text-center text-heading font-bold">{artist.name}</p>
</a>
