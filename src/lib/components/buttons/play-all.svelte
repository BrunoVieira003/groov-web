<script lang="ts">
    import { songQueue, type Collection } from "$lib/state/queue.svelte";
    import playIcon from '$lib/assets/icons/play.svg?raw'
    import type Song from "$lib/types/song";

    interface PropsType{
        tracks: Song[],
        collection?: Collection
    }

    let { tracks, collection }: PropsType = $props()

    function handlePlayAll(){
        songQueue.playQueue(tracks, 0, collection)
    }
</script>

<button class="btn btn-primary gap-1 py-1.5 pl-2 pr-3" onclick={handlePlayAll}>
    <div class="size-7">
        {@html playIcon}
    </div>
    Play
</button>
