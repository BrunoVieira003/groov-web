<script lang="ts">
    import { songQueue } from "$lib/state/queue.svelte";
    import nextIcon from "$lib/assets/icons/next.svg?raw";

    let enabled = $derived(!(songQueue.loopMode === "repeat-off" && songQueue.currentIndex === songQueue.tracks.length - 1))
</script>

<button onclick={songQueue.nextTrack} class="btn-icon disabled:opacity-20 disabled:cursor-default" title="Next" disabled={!enabled}>
    <div class="size-5.5">
        {@html nextIcon}
    </div>
</button>
