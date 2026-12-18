<script lang="ts">
    import type { AlbumSummary } from "$lib/types/album";
    import { settings, type AlbumLayout } from "$lib/state/settings.svelte";
    import DefaultAlbum from "./DefaultAlbum.svelte";
    import CasseteAlbum from "./CasseteAlbum.svelte";

    interface Props{
        albums: AlbumSummary[]
        emptyMessage?: string
    }

    let { albums, emptyMessage = "No albums here yet!" }: Props = $props()

    const layouts: Record<AlbumLayout, { component: typeof DefaultAlbum, grid: string }> = {
        default: {
            component: DefaultAlbum,
            grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 sm:gap-6",
        },
        cassete: {
            component: CasseteAlbum,
            grid: "grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6",
        },
    }

    let layout = $derived(layouts[settings.albumLayout])
</script>

<div class={["grid", layout.grid]}>
    {#each albums as album (album.id)}
        <layout.component {album}/>
    {:else}
        <p class="col-span-full text-heading text-lg">{emptyMessage}</p>
    {/each}
</div>
