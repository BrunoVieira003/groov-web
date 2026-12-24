<script lang="ts">
    import type Song from "$lib/types/song";
    import { songQueue, type Collection } from "$lib/state/queue.svelte";
    import toast from "svelte-hot-french-toast";
    import { invalidateAll } from "$app/navigation";
    import { player } from "$lib/state/player.svelte";
    import SongItem from "./song-item.svelte";
    import { setCollection } from "$lib/contexts/collection-context";
    import ContextMenu, {
        type ContextAction,
    } from "./context-menu/context-menu.svelte";
    import { songAction } from "$lib/state/songAction.svelte";
    import { API_URL } from "$lib";
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import nextIcon from "$lib/assets/icons/next.svg?raw";
    import addToQueueIcon from "$lib/assets/icons/add-queue.svg?raw";
    import addToPlaylistIcon from "$lib/assets/icons/add-to-playlist.svg?raw";
    import goToAlbumIcon from "$lib/assets/icons/go-to-album.svg?raw";

    interface props {
        collection?: Collection
        tracks: Song[]
        extraActions?: ContextAction[]
        allowReorder?: boolean
    }

    let {collection, tracks, extraActions = [], allowReorder = false}: props = $props();

    type DragTargetEvent = DragEvent & {
        currentTarget: EventTarget & HTMLDivElement;
    };

    // svelte-ignore state_referenced_locally
    if (collection) {
        setCollection({ collection, tracks });
    }

    let windowWidth = $state<number>(10000);
    let compact = $derived(windowWidth <= 768);

    let contextMenu = $state<ContextMenu>();

    let actions = $derived<ContextAction[]>([
        {
            label: "Play next",
            icon: nextIcon,
            cmd: () => {
                if (!songAction.song) return;
                songQueue.playNext(songAction.song);
                toast.success("Song added to queue");
            },
        },
        {
            label: "Add to the queue",
            icon: addToQueueIcon,
            cmd: () => {
                if (!songAction.song) return;
                songQueue.addToQueue(songAction.song);
                toast.success("Song added to queue");
            },
        },
        ...(page.data.session
            ? [{
                label: "Add to playlist...",
                icon: addToPlaylistIcon,
                cmd: () => (songAction.addToPlaylistTarget = songAction.song ?? null),
            }]
            : []),

        ...(songAction.song?.album?.id &&
        !(collection?.type === "album" && collection.id === songAction.song.album.id)
            ? [{
                label: "Go to album",
                icon: goToAlbumIcon,
                cmd: () => goto(`/albums/${songAction.song?.album?.id}`),
            }]
            : []),
        ...extraActions,
    ]);

    function openContextMenu(e: MouseEvent, song: Song, index: number) {
        songAction.target(song, index);
        contextMenu?.show(e);
    }

    let dragFrom = $state<number | null>(null);
    let dragTo = $state<number | null>(null);

    function playItem(song: Song) {
        if (song.id === player.currentSong?.id) {
            player.togglePlay();
            return;
        }

        const songIndex = tracks.findIndex((s) => s.id === song.id);
        songQueue.playQueue(tracks, songIndex, collection);
        player.currentTime = 0;
    }

    function dragStart(e: DragTargetEvent) {
        if(!allowReorder) return;
        if (collection?.type !== "playlist") return;
        dragFrom = parseInt(e.currentTarget.dataset.index ?? "");
        if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
        }
    }

    function dragOver(e: DragTargetEvent) {
        if(!allowReorder) return;
        if (collection?.type !== "playlist") return;
        e.preventDefault();

        const currentIndex = e.currentTarget.dataset.index;

        if (
            currentIndex !== undefined &&
            dragFrom !== null &&
            dragFrom !== parseInt(currentIndex)
        ) {
            dragTo = parseInt(currentIndex);
            let [item] = tracks.splice(dragFrom, 1);
            tracks.splice(dragTo, 0, item);
            dragFrom = dragTo;
        }
    }

    function dragEnd(e: DragTargetEvent) {
        if(!allowReorder) return;
        if (collection?.type !== "playlist") return;
        dragFrom = null;
        dragTo = null;
        const relationIds = tracks.map((s) => s.relationId);

        fetch(`${API_URL}/playlists/${collection?.id}/reorder`, {
            headers: {
                "Content-Type": "application/json"
            },
            method: "PATCH",
            body: JSON.stringify({ relationIds }),
            credentials: "include",
        })
            .then(() => {
                toast.success("Order saved");
                invalidateAll();
            })
            .catch(() => {
                toast.error("Failed to save change playlist order");
            });
    }
</script>

<svelte:window bind:innerWidth={windowWidth} />

<div class="relative flex flex-col w-full">
    <div class="song-grid w-full text-legend">
        <p class="hidden md:block text-center">#</p>
        <p class="font-bold text-xs">TITLE</p>
        {#if collection?.type !== "album"}
            <p class="hidden md:block font-bold text-xs">ALBUM</p>
        {:else}
            <p class="hidden md:block font-bold text-xs">ARTISTS</p>
        {/if}
        <p class="hidden md:block font-bold text-xs justify-self-end">DURATION</p>
    </div>
    {#each tracks as song, index (index)}
        <hr class="text-divider">
        <SongItem
            {song}
            {index}
            trackNumber={song.trackNumber ?? index + 1}
            onPlay={() => playItem(song)}
            draggable={allowReorder && collection?.type === "playlist"}
            onDragStart={dragStart}
            onDragOver={dragOver}
            onDragEnd={dragEnd}
            onContextMenu={(e) => openContextMenu(e, song, index)}
            {compact}
        />
    {/each}
</div>

<ContextMenu
    bind:this={contextMenu}
    {actions}
    afterExecute={() => contextMenu?.hide()}
/>
