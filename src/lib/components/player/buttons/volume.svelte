<script lang="ts">
    import volumeIcon from "$lib/assets/icons/volume.svg?raw";
    import muteIcon from "$lib/assets/icons/mute.svg?raw";
    import { player } from "$lib/state/player.svelte";

    let previousVolume = $state(player.volume);
    let muted = $derived(player.volume === 0);
    let progress = $derived(player.volume * 100);

    function toggleMute() {
        if (!muted) {
            previousVolume = player.volume;
            player.volume = 0;
        } else {
            player.volume = previousVolume !== 0 ? previousVolume : 1;
        }
    }
</script>

<div class="flex items-center gap-1">
    <button class="btn-icon" title={muted ? "Unmute" : "Mute"} onclick={toggleMute}>
        <div class="size-6">
            {#if muted}
                {@html muteIcon}
            {:else}
                {@html volumeIcon}
            {/if}
        </div>
    </button>

    <input
        type="range"
        bind:value={player.volume}
        class="volume-control"
        onchange={() => (previousVolume = player.volume)}
        min="0"
        max="1"
        step="0.01"
        style:--background="linear-gradient(90deg, var(--color-heading) {progress}%,
        var(--color-border) {progress}%)"
    />
</div>

<style>
    .volume-control {
        appearance: none;
        width: 100%;
        height: 0.5rem;
        border-radius: 9999px;
        background: var(--background);
        cursor: pointer;
    }

    .volume-control::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 1rem;
        height: 1rem;
        border-radius: 100%;
        background: var(--color-heading);
        box-shadow: none;
    }

    .volume-control::-moz-range-thumb {
        border: none;
        width: 1rem;
        height: 1rem;
        border-radius: 100%;
        background: var(--color-heading);
        box-shadow: none;
    }
</style>
