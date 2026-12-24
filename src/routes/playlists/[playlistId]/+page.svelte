<script lang="ts">
    import PlayAll from "$lib/components/buttons/play-all.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import toast from "svelte-hot-french-toast";
    import type { PageProps } from "./$types";
    import { songAction } from "$lib/state/songAction.svelte";
    import { goto, invalidateAll } from "$app/navigation";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import EditIcon from "$lib/assets/icons/edit.svg?raw";
    import removeFromPlaylistIcon from "$lib/assets/icons/remove-from-playlist.svg?raw";
    import { editable } from "$lib/plugins/editable";
    import Modal from "$lib/components/modal.svelte";
    import { updatePlaylistCover } from "$lib/actions/playlist";
    import { API_URL } from "$lib";
    import type { Collection } from "$lib/state/queue.svelte";
    import { formatCount } from "$lib/formatters/count";
    import { page } from "$app/state";
    import trashIcon from "$lib/assets/icons/trash.svg?raw"
    import visibleIcon from "$lib/assets/icons/visible.svg?raw"
    import notVisibleIcon from "$lib/assets/icons/not-visible.svg?raw"

    let { data }: PageProps = $props()

    let collection = $derived<Collection>({id: data.playlist?.id || '', type: 'playlist', name: data.playlist?.title || ''})

    let editing = $state(false)
    let pictureModal = $state<Modal>()
    let editPictureButton = $state(false)
    let editTitleButton = $state(false)
    let pictures = $state<FileList | null>(null)
    let coverVersion = $state(0)
    let pictureSrc = $derived(`${API_URL}/playlists/${data.playlist?.id}/cover?v=${coverVersion}`)

    let isOwner = $derived(page.data.session?.user.id === data.playlist?.owner?.id)
    let isPublic = $derived(data.playlist?.public)

    let extraActions = $derived.by(() => {
        if(isOwner){
            return [
                {label: 'Remove from playlist', icon: removeFromPlaylistIcon, cmd: () => removeFromPlaylist(data.playlist?.id)}
            ]
        }

        return []
    })

    function updatePlaylist(playlistId: string | undefined, title: string){
        if (!playlistId) return;

        fetch(`${API_URL}/playlists/${playlistId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title
            }),
            credentials: "include",
        })
            .then(() => {
                toast.success("Title updated");
            })
            .catch(() => {
                toast.error("Failed to update title from playlist");
            })
            .finally(async () => {
                await invalidateAll();
                editing = false
            });
    }

    function updatePlaylistVisibility(playlistId: string | undefined, visible: boolean){
        console.log(playlistId, visible)
        if (!playlistId) return;

        fetch(`${API_URL}/playlists/${playlistId}/visibility`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                public: visible
            }),
            credentials: "include",
        })
            .then(() => {
                toast.success("Visibility updated");
            })
            .catch(() => {
                toast.error("Failed to update visibility from playlist");
            })
            .finally(async () => {
                await invalidateAll();
                editing = false
            });
    }

    async function handleUpdateCover(e?: any){
        e.preventDefault()
        const formData = new FormData(e.target)

        await updatePlaylistCover(data.playlist?.id || '', formData)
        toast.success('Cover updated')
        coverVersion++
        pictureModal?.hide()
    } 

    function clearPictureForm(closeModal: boolean = true){
        pictures = null
        if(closeModal){
            pictureModal?.hide()
        }
    }

    function removeFromPlaylist(playlistId: string | undefined) {
        if (!playlistId) return;

        fetch(`${API_URL}/playlists/${playlistId}/song/${songAction.song?.relationId}`, {
            method: "DELETE",
            credentials: "include",
        })
            .then(() => {
                toast.success("Song removed from playlist");
            })
            .catch(() => {
                toast.error("Failed to remove song from playlist");
            })
            .finally(async () => {
                await invalidateAll();
            });
    }

    function deletePlaylist(e: any, playlistId: string){
        e.stopPropagation()
        if(playlistId === "") return;
        fetch(`${API_URL}/playlists/${playlistId}`, {method: 'delete', credentials: 'include'})
        .then(() => toast.success('Playlist removed'))
        .catch(() => toast.error('Failed to remove playlist'))
        .finally(() => goto("/playlists"))
    }

    
</script>


<div class="w-full flex not-sm:flex-col gap-6 mb-6">
    <div class="relative self-center"
    role="alert"
    onmouseenter={() => editPictureButton = true}
    onmouseleave={() => editPictureButton = false}
    >
        <img
        src={pictureSrc}
        alt="playlist_cover_art"
        class="cover size-80 rounded-xl shadow-cover"
        {@attach fallbackImage}
        >

        {#if isOwner && editPictureButton}
            <button
            class="absolute bottom-0 right-0 text-heading bg-background p-2 size-10 rounded-tl-lg rounded-br-xl cursor-pointer"
            onclick={() => pictureModal?.show()}
            >
            {@html EditIcon}
        </button>
        {/if}
    </div>

    <div class="flex flex-col justify-between gap-6 min-w-0 not-sm:text-center">
        <div>
            <p class="mb-1 text-sm text-legend">Playlist</p>
            <div
            class="flex gap-4 not-sm:justify-center"
            role="alert"
            onmouseenter={() => editTitleButton = true}
            onmouseleave={() => editTitleButton = false}
            >
                <h1
                class="text-5xl text-heading"
                class:editable={editing}
                {@attach editable(
                    data.playlist?.title,
                    (v) => updatePlaylist(data.playlist?.id, v),
                    editing
                )}
                >
                {""}
                </h1>
                {#if isOwner && editTitleButton}
                    <button type="button" onclick={() => editing = true } class="size-6 text-legend hover:text-heading cursor-pointer">{@html EditIcon}</button>
                {/if}
            </div>
            <p class="text-sm text-legend mt-2 mb-4">by {data.playlist?.owner?.name}</p>
            <p class="text-sm text-legend">{formatCount(data.playlist?.songs.length, 'song')}</p>
        </div>
        <div class="flex gap-2 items-center not-sm:justify-center">
            <PlayAll tracks={data.playlist?.songs || []} {collection}/>
        </div>
        {#if isOwner}
            <div class="flex">
                <button class="btn btn-ghost" onclick={() => updatePlaylistVisibility(data.playlist?.id, !data.playlist?.public)}>
                    {#if isPublic}
                        <span class="size-5 shrink-0 text-subheading h-fit">{@html visibleIcon}</span>
                    {:else}
                        <span class="size-5 shrink-0 text-subheading h-fit">{@html notVisibleIcon}</span>
                    {/if}
                    Toggle visibility to {isPublic ? "private" : "public"}
                </button>
                <button class="btn btn-ghost flex items-center justify-center" onclick={(e) => deletePlaylist(e, data.playlist?.id || "")}>
                    <span class="size-5 shrink-0 text-subheading h-fit -translate-y-0.5">{@html trashIcon}</span>
                    Delete playlist
                </button>
            </div>
        {/if}
    </div>
</div>

<SongList
{collection}
tracks={data.playlist?.songs || []}
extraActions={extraActions}
allowReorder={isOwner}
/>

<Modal bind:this={pictureModal} title="Update playlist picture">
    <form class="flex flex-col gap-4" method="POST" action="?/updateCover" enctype="multipart/form-data" onsubmit={handleUpdateCover}>
        <p class="text-subheading">Choose a picture for the playlist</p>
        <input name="file" bind:files={pictures} id="picture" type="file" class="hidden"/>
        {#if pictures && pictures.length > 0}
            <div class="flex flex-col gap-6">
                <div class="flex w-full justify-center items-center gap-4 min-w-0">
                    <p class="min-w-0 truncate p-4 text-heading bg-surface-active rounded-md">{pictures.item(0)?.name}</p>
                    <button type="button" onclick={() => clearPictureForm(false)} class="btn btn-ghost shrink-0 text-sm text-subheading">Clear</button>
                </div>
                <div class="flex w-full gap-2 justify-end">
                    <button type="button" onclick={() => clearPictureForm()} class="btn btn-secondary">Cancel</button>
                    <button type="submit" class="btn btn-primary">Submit</button>
                </div>
            </div>
        {:else}
            <label for="picture" class="dropzone aspect-square self-center w-full max-w-80">Choose file</label>
        {/if}
    </form>
</Modal>

<style>
    .editable{
        outline: none;
        white-space: nowrap;
        overflow-x: auto;
        overflow-y: hidden;
        background-color: var(--color-surface);
        padding: 0.4rem;
        border-radius: 0.8rem;
    }
</style>