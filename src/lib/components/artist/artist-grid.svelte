<script lang="ts">
    import type { ArtistSummary } from "$lib/types/artist";
    import ArtistItem from "./artist-item.svelte";

    interface Props{
        artists: ArtistSummary[]
        emptyMessage?: string
    }

    let { artists, emptyMessage = "No artists found." }: Props = $props()
</script>

<div class="grid sm:gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
    {#each artists as artist (artist.id)}
        <ArtistItem {artist}/>
    {:else}
        <p class="col-span-full text-heading text-lg">{emptyMessage}</p>
    {/each}
</div>
