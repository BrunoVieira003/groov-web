<script lang="ts">
    import { API_URL } from "$lib";
    import AlbumGrid from "$lib/components/album/album-grid.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import Tabs from "$lib/components/tabs.svelte";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import { formatCount } from "$lib/formatters/count";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props()

    let currentTab = $state("Songs")
</script>

<div class="flex not-sm:flex-col items-center gap-6 sm:gap-10 mb-6 not-sm:text-center">
    <img class="cover size-50 rounded-full shadow-cover" src="{API_URL}/artists/{data.artist?.id}/cover" alt="artist_cover" {@attach fallbackImage}>
    <div>
        <p class="mb-1 text-sm text-legend">Artist</p>
        <h1 class="text-5xl mb-2 text-heading">{data.artist?.name}</h1>
        <p class="text-sm text-legend">{formatCount(data.artist?.songs.length, 'song')}</p>
    </div>
</div>

<Tabs tabs={["Songs", "Albums"]} bind:currentTab>
    {#if currentTab === 'Songs'}
        <SongList
            collection={ {id: data.artist?.id, type: 'artist', name: data.artist?.name || ''} }
            tracks={data.artist?.songs || []}
        />
    {:else if currentTab === 'Albums'}
        <AlbumGrid albums={data.artist?.albums || []}/>
    {/if}
</Tabs>
