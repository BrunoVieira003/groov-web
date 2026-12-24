<script lang="ts">
    import { formatSongTime } from "$lib/formatters/songTime";
    import PlayButton from "./buttons/play-button.svelte";
    import ArtistsLabel from "../artists-label.svelte";
    import PreviousButton from "./buttons/previous-button.svelte";
    import NextButton from "./buttons/next-button.svelte";
    import ToggleViewButton from "./buttons/toggle-view-button.svelte";
    import ProgressBar from "../progress-bar.svelte";
    import ModeButton from "./buttons/mode-button.svelte";
    import Marquee from "../marquee.svelte";
    import Volume from "./buttons/volume.svelte";
    import { fly } from "svelte/transition";
    import { player } from "$lib/state/player.svelte";
    import { settings } from "$lib/state/settings.svelte";
    import Cassete from "../cassete.svelte";
    import LyricsButton from "./buttons/lyrics-button.svelte";
    import BarVisualizer from "../visualizers/bar-visualizer.svelte";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import { API_URL } from "$lib";

    let coverArtURL = $derived(`${API_URL}/songs/${player.currentSong?.id}/cover`);
</script>

<div
    class="absolute top-0 h-full flex flex-col items-center justify-evenly w-full py-10 bg-background"
    transition:fly={{ duration: 100 }}
>
    <div class="absolute bottom-0 w-full h-1/2">
        <BarVisualizer />
    </div>
    <div
        class="w-full h-full full-view"
        style="background-image: url({coverArtURL}); opacity: 0.4;"
    ></div>

    <div
        class="w-11/12 sm:w-5/6 lg:w-3/5 flex flex-col data-[layout=cassete]:flex-col md:flex-row items-center data-[layout=cassete]:gap-6 gap-10 xl:gap-16 z-1"
        data-layout={settings.albumLayout}
    >
        {#if settings.albumLayout === "default"}
            <img
                src={coverArtURL}
                alt="cover_art"
                class="cover size-100 rounded-xl"
                {@attach fallbackImage}
            />
        {/if}

        {#if settings.albumLayout === "cassete"}
            <div class="w-2/4">
                <Cassete
                    title={player.currentSong?.title}
                    sidetitle={player.currentSong?.authors
                        .map((a) => a.name)
                        .join(" • ")}
                    tagText={String(player.currentSong?.year || "")}
                    subtitle={player.currentSong?.album?.title || ""}
                    color={player.currentSong?.colors.vibrant}
                    spinning={!player.paused}
                />
            </div>
        {/if}

        <div
            class="flex flex-col w-full gap-10 overflow-x-hidden"
            data-layout={settings.albumLayout}
        >
            <div>
                {#if settings.albumLayout === "default"}
                    <Marquee>
                        <p
                            class="text-(--colorful-light) font-bold text-5xl text-shadow-lg"
                        >
                            {player.currentSong?.title}
                        </p>
                    </Marquee>
                {/if}
                <div
                    class="data-[layout=cassete]:mx-auto w-fit"
                    data-layout={settings.albumLayout}
                >
                    <ArtistsLabel
                        artists={player.currentSong?.authors || []}
                        size="big"
                        color="default"
                    />
                </div>
            </div>

            <div
                class="flex flex-col w-full items-center gap-2 justify-center z-1"
            >
                <div class="flex w-full items-center justify-between gap-2">
                    <p class="w-fit text-nowrap text-xs text-subheading">
                        {formatSongTime(player.currentTime, !!player.currentSong)}
                    </p>
                    <div class="flex items-center gap-2">
                        <PreviousButton />

                        <PlayButton paused={player.paused} onclick={player.togglePlay} />

                        <NextButton />
                    </div>
                    <p class="w-fit text-nowrap text-xs text-subheading">
                        {formatSongTime(player.duration, !!player.currentSong)}
                    </p>
                </div>

                <ProgressBar
                    min={0}
                    max={player.duration}
                    bind:value={player.currentTime}
                    interactive
                />
            </div>

            <div
                class="not-sm:hidden mx-auto w-full sm:w-fit flex gap-2 sm:gap-4 justify-center items-center"
            >
                <ModeButton />
                <LyricsButton />
                <ToggleViewButton />
                <Volume />
            </div>
        </div>
    </div>

    <div class="w-1/3 flex justify-center z-1"></div>
</div>

<style>
    .full-view {
        position: absolute;
        top: 0;
        background-repeat: no-repeat;
        background-size: cover;
        filter: blur(200px);
        box-shadow: inset 0 0 150px rgba(0, 0, 0, 0.8);
    }
</style>
