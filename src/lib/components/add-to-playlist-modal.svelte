<script lang="ts">
    import { API_URL } from "$lib";
    import { beforeNavigate } from "$app/navigation";
    import toast from "svelte-hot-french-toast";
    import Modal from "./modal.svelte";
    import PlaylistSelect from "./forms/playlist-select.svelte";
    import { songAction } from "$lib/state/songAction.svelte";

    // Single instance, mounted once in the root layout.
    // Any song row opens it by setting `songAction.addToPlaylistTarget`.

    beforeNavigate(() => (songAction.addToPlaylistTarget = null))

    async function addToPlaylist(playlistId: string) {
        const song = songAction.addToPlaylistTarget
        if (!song?.id || !playlistId) return

        try {
            const response = await fetch(`${API_URL}/playlists/${playlistId}/song`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ songIds: [song.id] }),
                credentials: "include",
            })
            if (!response.ok) throw new Error(`HTTP ${response.status}`)

            toast.success("Song added to playlist")
            songAction.addToPlaylistTarget = null
        } catch (e) {
            toast.error("Failed to add song to playlist")
        }
    }
</script>

<Modal
    title="Add to playlist"
    bind:open={
        () => songAction.addToPlaylistTarget !== null,
        (value) => { if (!value) songAction.addToPlaylistTarget = null }
    }
>
    <p class="text-subheading mb-4">
        Choose a playlist to add
        <span class="text-heading font-semibold break-words">{songAction.addToPlaylistTarget?.title}</span>
    </p>
    <PlaylistSelect onPick={addToPlaylist}/>
</Modal>
