<script lang="ts">
    import { page } from "$app/state";
    import { goto } from "$app/navigation";
    import { slide } from "svelte/transition";
    import type { PageProps } from "./$types";
    import Chip from "$lib/components/chip.svelte";
    import PageHeader from "$lib/components/page-header.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import ArtistGrid from "$lib/components/artist/artist-grid.svelte";
    import AlbumGrid from "$lib/components/album/album-grid.svelte";
    import PlaylistItem from "$lib/components/playlist/playlist-item.svelte";
    import { formatCount } from "$lib/formatters/count";
    import PlaylistGrid from "$lib/components/playlist/playlist-grid.svelte";
    import PlaylistGridItem from "$lib/components/playlist/playlist-grid-item.svelte";

    let { data }: PageProps = $props();
    let filters = $state({
        songs: true,
        artists: true,
        albums: true,
        playlists: true,
    });

    let query = $derived(page.url.searchParams.get("q") ?? "");
</script>

{#snippet sectionHeader(title: string, count: number | undefined)}
    <div class="mb-6 not-sm:text-center">
        <h2 class="text-3xl text-subheading mb-2">{title}</h2>
        <p class="text-legend">{formatCount(count, "result")}</p>
    </div>
{/snippet}

<PageHeader title={`Results for "${query}"`}/>
<div class="flex gap-2 mb-10 w-fit mx-auto sm:mx-0">
    <Chip bind:active={filters.songs}>Songs</Chip>
    <Chip bind:active={filters.artists}>Artists</Chip>
    <Chip bind:active={filters.albums}>Albums</Chip>
    <Chip bind:active={filters.playlists}>Playlists</Chip>
</div>

<div class="flex flex-col gap-10 w-full">
    {#if filters.songs}
        <section transition:slide={{ duration: 200 }}>
            {@render sectionHeader("Songs", data.songs?.length)}
            <SongList
                collection={ {id: '', name: `Search '${query}'`, type: 'search'} }
                tracks={data.songs || []}
            />
        </section>
    {/if}

    {#if filters.artists}
        <section transition:slide={{ duration: 200 }}>
            {@render sectionHeader("Artists", data.artists?.length)}
            <ArtistGrid artists={data.artists || []}/>
        </section>
    {/if}

    {#if filters.albums}
        <section transition:slide={{ duration: 200 }}>
            {@render sectionHeader("Albums", data.albums?.length)}
            <AlbumGrid albums={data.albums || []} emptyMessage="No albums found."/>
        </section>
    {/if}

    {#if filters.playlists}
        <section transition:slide={{ duration: 200 }}>
            {@render sectionHeader("Playlists", data.playlists?.length)}
            <PlaylistGrid>
                {#each data.playlists || [] as playlist (playlist.id)}
                    <PlaylistGridItem {playlist}/>
                {/each}
            </PlaylistGrid>
        </section>
    {/if}
</div>
