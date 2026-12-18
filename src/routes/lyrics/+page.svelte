<script lang="ts">
    import { API_URL } from "$lib";
    import { player } from "$lib/state/player.svelte";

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

    $effect(() => {
        const id = songId;
        resetLyrics();

        if (!id) {
            loading = false;
            return;
        }

        // aborted when the song changes (or the page unmounts), so a slow
        // response from the previous song can never overwrite the current one
        const controller = new AbortController();
        loading = true;

        (async () => {
            try {
                const response = await fetch(`${API_URL}/songs/${id}/lyrics`, {
                    signal: controller.signal,
                });
                if (!response.ok) return;

                const data: LyricResponse =
                    (await response.json()) satisfies LyricResponse;
                if (controller.signal.aborted) return;

                synced = data.synced;
                if (data.synced) {
                    syncedLyrics = data.lyrics;
                } else {
                    unsyncedLyrics = data.lyrics;
                }

                hasLyrics = true;
            } catch (e) {
                if (controller.signal.aborted) return;
                resetLyrics();
            } finally {
                if (!controller.signal.aborted) loading = false;
            }
        })();

        return () => controller.abort();
    });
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
    <div class="flex items-center justify-center size-full">
        <h2 class="text-5xl text-heading">No lyrics for this song</h2>
    </div>
{/if}
