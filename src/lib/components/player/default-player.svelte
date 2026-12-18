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
    import LyricsButton from "./buttons/lyrics-button.svelte";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import { API_URL } from "$lib";

    let coverArtURL = $derived(`${API_URL}/songs/${player.currentSong?.id}/cover`);
</script>

<div class="sm:hidden h-px">
    <ProgressBar
        min={0}
        max={player.duration}
        bind:value={player.currentTime}
        interactive
    />
</div>

<div
    class="player-bar text-heading"
    transition:fly={{ duration: 200, y: 100 }}
>
    <div
        class="w-full sm:w-1/4 flex items-center gap-2 sm:gap-4 overflow-hidden"
    >
        <img
            src={coverArtURL}
            alt="cover_art"
            class="cover size-16 rounded-lg"
            {@attach fallbackImage}
        />
        <div class="w-full overflow-hidden">
            <Marquee
                ><a
                    class="text-(--colorful) font-bold text-base w-fit hover:underline"
                    href="/playing">{player.currentSong?.title}</a
                ></Marquee
            >
            <ArtistsLabel artists={player.currentSong?.authors || []} size="small" />
        </div>
    </div>

    <div
        class="flex flex-col w-fit px-4 sm:w-2/4 items-center gap-2 justify-center"
    >
        <div class="flex items-center justify-between w-full lg:gap-2">
            <p class="not-sm:hidden w-fit text-nowrap text-xs text-subheading">
                {formatSongTime(player.currentTime, !!player.currentSong)}
            </p>
            <div class="flex items-center gap-2">
                <PreviousButton />

                <PlayButton paused={player.paused} onclick={player.togglePlay} />

                <NextButton />
            </div>
            <p class="not-sm:hidden w-fit text-nowrap text-xs text-subheading">
                {formatSongTime(player.duration, !!player.currentSong)}
            </p>
        </div>
        <div class="not-sm:hidden w-full">
            <ProgressBar
                min={0}
                max={player.duration}
                bind:value={player.currentTime}
                interactive
            />
        </div>
    </div>

    <div
        class="not-sm:hidden w-full sm:w-1/4 flex gap-2 sm:gap-4 justify-center items-center"
    >
        <ModeButton />
        <LyricsButton />
        <ToggleViewButton />
        <Volume />
    </div>
</div>
