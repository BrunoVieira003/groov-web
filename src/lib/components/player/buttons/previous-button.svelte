<script lang="ts">
    import { songQueue } from "$lib/state/queue.svelte";
    import previousIcon from "$lib/assets/icons/previous.svg?raw";

    let enabled = $derived(!(songQueue.loopMode === "repeat-off" && songQueue.currentIndex === 0))
</script>

<button onclick={songQueue.previousTrack} class="btn-icon disabled:opacity-20 disabled:cursor-default" title="Previous" disabled={!enabled}>
    <div class="size-5.5">
        {@html previousIcon}
    </div>
</button>
