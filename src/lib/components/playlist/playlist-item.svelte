<script lang="ts">
    import { fallbackImage } from "$lib/plugins/fallbackImage"
    import type { PlaylistSummary } from "$lib/types/playlist"
    import trashIcon from "$lib/assets/icons/trash.svg?raw"
    import toast from "svelte-hot-french-toast";
    import { invalidateAll } from "$app/navigation";
    import type { MouseEventHandler } from "svelte/elements";
    import { API_URL } from "$lib";

    interface PropsType{
        playlist : PlaylistSummary
        onclick?: MouseEventHandler<HTMLDivElement>
        deletable?: boolean
    }

    let { playlist, onclick, deletable = true }: PropsType = $props()

    function deletePlaylist(e: any, playlistId: string){
        e.stopPropagation()
        fetch(`${API_URL}/playlists/${playlistId}`, {method: 'delete', credentials: 'include'})
        .then(() => toast.success('Playlist removed'))
        .catch(() => toast.error('Failed to remove playlist'))
        .finally(() => invalidateAll())
    }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<div {onclick} role="button" tabindex="-1" class="grid grid-cols-[1fr_auto] items-center gap-2 p-4 rounded-md hover:bg-bg-hover cursor-pointer w-full">
    <div class="flex items-center gap-4 min-w-0">
        <img
        src="{API_URL}/playlists/{playlist.id}/cover"
        alt="playlist_cover_art"
        class="cover size-12 rounded-lg"
        {@attach fallbackImage}
        >
        <p class="text-heading font-bold truncate">{playlist.title}</p>
    </div>
    {#if deletable}
        <button class="btn btn-ghost p-2 hover:text-danger" title="Remove playlist" onclick={(e) => deletePlaylist(e, playlist.id || '')}>
            {@html trashIcon}
        </button>
    {/if}
</div>
