<script lang="ts">
    import { songQueue } from "$lib/state/queue.svelte";
    import addToQueueIcon from '$lib/assets/icons/add-queue.svg?raw'
    import type Song from "$lib/types/song";

    interface PropsType{
        tracks: Song[],
    }

    let { tracks }: PropsType = $props()

    function handleAddToQueue(){
        for(let t of tracks){
            songQueue.addToQueue(t)
        }
    }
</script>

<button class="btn btn-ghost gap-1 py-1.5 pl-2 pr-3" onclick={handleAddToQueue}>
    <div class="size-7">
        {@html addToQueueIcon}
    </div>
    Add to queue
</button>
