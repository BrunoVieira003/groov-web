<script lang="ts">
    import { songQueue } from "$lib/state/queue.svelte";
    import repeatOffIcon from "$lib/assets/icons/repeat-off.svg?raw"
    import repeatAllIcon from "$lib/assets/icons/repeat-all.svg?raw"
    import repeatOneIcon from "$lib/assets/icons/repeat-one.svg?raw"

    const modes = {
        "repeat-off": { title: "No repeat", icon: repeatOffIcon, next: "repeat-all" },
        "repeat-all": { title: "Repeat all", icon: repeatAllIcon, next: "repeat-one" },
        "repeat-one": { title: "Repeat one", icon: repeatOneIcon, next: "repeat-off" },
    } as const

    let mode = $derived(modes[songQueue.loopMode])
</script>

<button
    class="btn-icon"
    title={mode.title}
    onclick={() => (songQueue.loopMode = mode.next)}
>
    <div class="size-6">
        {@html mode.icon}
    </div>
</button>
