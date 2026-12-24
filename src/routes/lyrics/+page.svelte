<script lang="ts">
    import { invalidate, invalidateAll, refreshAll } from "$app/navigation";
    import { API_URL } from "$lib";
    import { player } from "$lib/state/player.svelte";
    import toast from "svelte-hot-french-toast";
    import lyricsIcon from "$lib/assets/icons/lyrics.svg?raw"

    type UnsyncedLyrics = string[];
    type SyncedLyrics = { time: number; text: string }[];

    type LyricResponse =
        | { synced: false; lyrics: UnsyncedLyrics }
        | { synced: true; lyrics: SyncedLyrics };

    let unsyncedLyrics = $state<UnsyncedLyrics>([]);
    let syncedLyrics = $state<SyncedLyrics>([]);
    let synced = $state<boolean>(false);
    let hasLyrics = $state(false);
    let loading = $state(false);

    let isScrollFree = $state(false)

    // last line that already started; -1 before the first line
    let currentLine = $derived(
        syncedLyrics.findLastIndex((line) => line.time <= player.currentTime),
    );

    // a primitive, so re-setting the same song (e.g. repeat-one) does not refetch the lyrics
    let songId = $derived(player.currentSong?.id);

    function resetLyrics() {
        unsyncedLyrics = [];
        syncedLyrics = [];
        synced = false;
        hasLyrics = false;
    }

    let syncedElements = $state<HTMLElement[]>([]);

    $effect(() => {
        const element = syncedElements[currentLine];
        if (element && !isScrollFree) {
            element.scrollIntoView({ block: "center", behavior: "smooth" });
        }
    });

    async function loadLyrics(id: string, signal?: AbortSignal): Promise<boolean> {
        const response = await fetch(`${API_URL}/songs/${id}/lyrics`, { signal });
        if (!response.ok) return false;

        const data: LyricResponse = await response.json();
        // the song may have changed while the request was in flight
        if (signal?.aborted || songId !== id) return false;

        synced = data.synced;
        if (data.synced) syncedLyrics = data.lyrics;
        else unsyncedLyrics = data.lyrics;

        hasLyrics = true;
        return true;
    }

    $effect(() => {
        const id = songId;
        resetLyrics();

        if (!id) {
            loading = false;
            return;
        }

        const controller = new AbortController();
        loading = true;

        loadLyrics(id, controller.signal)
            .catch(() => {}) // aborted or offline: keeps "No lyrics"
            .finally(() => {
                if (!controller.signal.aborted) loading = false;
            });

        return () => controller.abort();
    });

    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    async function searchLyricForSong() {
        const id = songId;
        if (!id) return;

        try {
            const response = await fetch(`${API_URL}/tasks/lyrics/search`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ songId: id }),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            for (let attempt = 0; attempt < 10; attempt++) {
                await wait(1500);
                if (songId !== id) return; // moved on to another song
                if (await loadLyrics(id)) {
                    toast.success("Lyrics found");
                    return;
                }
            }
            toast.error("No lyrics found for this song");
        } catch {
            toast.error("Failed to search for lyrics");
        }
    }
</script>

{#if loading}
    <!-- avoid flashing "No lyrics" while the request is in flight -->
{:else if hasLyrics}
    {#if synced}
        {#if isScrollFree}
            <button onclick={() => isScrollFree = false} class="btn btn-secondary sticky top-11/12 left-1/2 -translate-x-1/2 z-10 px-4 rounded-full font-bold text-xl shadow-soft">Sync</button>
        {/if}
        <div
            onwheel={() => {isScrollFree = true}}
            class="flex flex-col items-center gap-8"
        >
            {#each syncedLyrics as lyric, line}
                <button
                    bind:this={syncedElements[line]}
                    class={[
                        "w-fit transition-all cursor-pointer",
                        currentLine === line ? "text-5xl text-(--colorful)" : "text-4xl text-legend hover:text-subheading",
                    ]}
                    onclick={() => {player.currentTime = lyric.time; isScrollFree = false}}
                >
                    {lyric.text}
                </button>
            {/each}
        </div>
    {:else}
        {#each unsyncedLyrics as lyric}
            <p class="text-center text-2xl text-subheading">{lyric}</p>
        {/each}
    {/if}
{:else}
    <div class="flex flex-col gap-4 items-center justify-center size-full">
        <h2 class="text-5xl text-heading">No lyrics for this song</h2>
        {#if player.currentSong}
            <button class="btn btn-ghost" onclick={searchLyricForSong}>
                <span class="size-5 shrink-0 text-subheading h-fit">{@html lyricsIcon}</span>
                Search for lyrics
            </button>
        {/if}
    </div>
{/if}
