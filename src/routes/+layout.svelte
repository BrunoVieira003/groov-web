<script lang="ts">
    import "./layout.css";
    import favicon from "$lib/assets/favicon.svg";
    import Player from "$lib/components/player/default-player.svelte";
    import Header from "$lib/components/header.svelte";
    import { Toaster } from "svelte-hot-french-toast";
    import { API_URL } from "$lib";
    import { songQueue } from "$lib/state/queue.svelte";
    import { view } from "$lib/state/view.svelte";
    import FullPlayer from "$lib/components/player/full-player.svelte";
    import TaskList from "$lib/components/task-list.svelte";
    import { randomNoSongPhrases } from "$lib/plugins/phrases";
    import { player } from "$lib/state/player.svelte";
    import type { Snippet } from "svelte";
    import type { Snapshot } from "@sveltejs/kit";
    import {
        settings,
        type AlbumLayout,
        type AudioVisualizerOptions,
        type MenuOption,
    } from "$lib/state/settings.svelte";
    import Sidemenu from "$lib/components/sidemenu.svelte";
    import AddToPlaylistModal from "$lib/components/add-to-playlist-modal.svelte";
    import { page } from "$app/state";
    import { PUBLIC_ROUTES } from "$lib/plugins/authClient";

    let { children }: { children: Snippet } = $props();

    // login and sign up are shown bare: no menu, no player, nothing to control yet
    let isPublicRoute = $derived(PUBLIC_ROUTES.includes(page.url.pathname));

    let source = $state<HTMLSourceElement>();

    interface PersistedConfigs {
        layout: AlbumLayout;
        visualizer: AudioVisualizerOptions;
        menuOption: MenuOption;
    }

    export const snapshot: Snapshot<PersistedConfigs> = {
        capture: () => ({
            layout: settings.albumLayout,
            visualizer: settings.audioVisualizer,
            menuOption: settings.menuOption,
        }),
        restore: (stored) => {
            settings.albumLayout = stored.layout;
            settings.audioVisualizer = stored.visualizer;
            settings.menuOption = stored.menuOption;
        },
    };

    // Media Session is missing on some webviews (e.g. WebKitGTK on the desktop client),
    // playback must not depend on it
    const hasMediaSession = () =>
        !!navigator.mediaSession && typeof MediaMetadata !== "undefined";

    // <audio> has to be reloaded for a new <source> src to take effect
    $effect(() => {
        const song = player.currentSong;
        const audio = player.element;
        if (!source || !audio || !song) return;

        source.src = `${API_URL}/songs/${song.id}`;
        audio.load();
    });

    $effect(() => {
        const song = player.currentSong;
        if (!song || !hasMediaSession()) return;

        navigator.mediaSession.metadata = new MediaMetadata({
            title: song.title,
            artist: song.authors.map((a) => a.name).join(", "),
            album: song.album ? song.album.title : "",
            artwork: [{ src: `${API_URL}/songs/${song.id}/cover` }],
        });
    });

    // the handlers never change, so they are registered once instead of on every song
    $effect(() => {
        if (!hasMediaSession()) return;

        navigator.mediaSession.setActionHandler("pause", player.togglePlay);
        navigator.mediaSession.setActionHandler("nexttrack", songQueue.nextTrack);
        navigator.mediaSession.setActionHandler(
            "previoustrack",
            songQueue.previousTrack,
        );
        navigator.mediaSession.setActionHandler(
            "seekforward",
            ({ seekOffset }) => (player.currentTime += seekOffset ?? 5),
        );
        navigator.mediaSession.setActionHandler(
            "seekbackward",
            ({ seekOffset }) => (player.currentTime -= seekOffset ?? 5),
        );
        navigator.mediaSession.setActionHandler("seekto", ({ seekTime }) => {
            if (seekTime) {
                player.currentTime = seekTime;
            }
        });
    });

    let title = $derived.by(() => {
        const song = player.currentSong;
        if (!song) return "Groov";

        return `${song.title} - ${song.authors.map((a) => a.name).at(0)} | Groov`;
    });
</script>

<svelte:head>
    <title>{title}</title>
    <link rel="icon" href={favicon} />
</svelte:head>

<audio
    class="hidden"
    bind:this={player.element}
    bind:duration={player.duration}
    bind:currentTime={player.currentTime}
    bind:paused={player.paused}
    bind:volume={player.volume}
    crossorigin="anonymous"
    autoplay
    onended={songQueue.nextTrack}
>
    <source bind:this={source} />
</audio>
<Toaster position="top-end" />

{#snippet emptyPlayer()}
    <div class="player-bar text-heading">
        <p class="font-bold">{randomNoSongPhrases()}</p>
    </div>
{/snippet}

<div
    class="flex w-full"
    style:--colorful={player.currentSong?.colors.vibrant}
    style:--colorful-light={player.currentSong?.colors.lightVibrant}
    style:--colorful-muted={player.currentSong?.colors.muted}
>
    {#if !isPublicRoute && view.mode === "default" && settings.menuOption === "sidemenu"}
        <Sidemenu />
    {/if}
    <div class="flex flex-1 flex-col mx-auto h-dvh bg-transparent overflow-hidden">
        {#if !isPublicRoute && view.mode === "default" && settings.menuOption === "header"}
            <Header />
        {/if}
        <div class="soft-accent-gradient gutter relative overflow-y-auto w-full flex-1 mb-2 pt-4">
            {@render children()}
        </div>
        {#if !isPublicRoute}
            {#if player.currentSong}
                {#if view.mode === "full"}
                    <FullPlayer />
                {:else}
                    <Player />
                {/if}
            {:else}
                {@render emptyPlayer()}
            {/if}
        {/if}
    </div>
</div>

<TaskList />
<AddToPlaylistModal />
