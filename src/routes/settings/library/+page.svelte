<script lang="ts">
    import UploadButton from "$lib/components/forms/upload-button.svelte";
    import SettingsGroup from "$lib/components/settings/settings-group.svelte";
    import SettingsAction from "$lib/components/settings/settings-action.svelte";
    import toast from "svelte-hot-french-toast";
    import searchIcon from '$lib/assets/icons/search.svg?raw'
    import uploadIcon from '$lib/assets/icons/upload.svg?raw'
    import pruneSongIcon from '$lib/assets/icons/cut-song.svg?raw'
    import pruneArtistIcon from '$lib/assets/icons/cut-artist.svg?raw'
    import pruneAlbumIcon from '$lib/assets/icons/cut-album.svg?raw'
    import pruneAssetIcon from '$lib/assets/icons/cut-asset.svg?raw'
    import { pruneAlbums, pruneArtists, pruneAssets, pruneSongs, scan, upload } from "$lib/actions/library";

    const handleUpload = async (e: SubmitEvent & { currentTarget: HTMLFormElement }) => {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)
        try{
            await upload(formData)
            toast.success('Song upload success')
            form.reset()
        }catch(e){
            toast.error('Error uploading song')
        }
    }

    function runTask(task: () => Promise<unknown>, label: string){
        return async (e: SubmitEvent) => {
            e.preventDefault()
            try{
                await task()
                toast.success(`${label} task initialized`)
            }catch(e){
                toast.error(`${label} failed`)
            }
        }
    }

    const maintenanceTasks = [
        {
            icon: pruneSongIcon,
            title: 'Prune songs',
            description: 'Verify the database for songs with no file associated. This is useful when you delete a file, but the app still has the song on the database',
            onsubmit: runTask(pruneSongs, 'Prune songs'),
        },
        {
            icon: pruneArtistIcon,
            title: 'Prune artists',
            description: 'Verify the database for artists with no song associated.',
            onsubmit: runTask(pruneArtists, 'Prune artists'),
        },
        {
            icon: pruneAlbumIcon,
            title: 'Prune albums',
            description: 'Verify the database for albums with no song associated.',
            onsubmit: runTask(pruneAlbums, 'Prune albums'),
        },
        {
            icon: pruneAssetIcon,
            title: 'Prune assets',
            description: 'Remove unused images for songs and albums',
            onsubmit: runTask(pruneAssets, 'Prune assets'),
        },
    ]
</script>

<div class="mb-8">
    <h2 class="text-3xl text-heading">Library</h2>
    <p class="text-legend">Manage your files and database</p>
</div>

<div class="flex flex-col gap-8">
    <SettingsGroup title="Files">
        <div class="rounded-md border border-border overflow-hidden divide-y divide-border">
            <SettingsAction
                icon={searchIcon}
                title="Scan folder"
                description="Scans your music directory and update database with new files or tags"
                onsubmit={runTask(scan, 'Scan folder')}
            />
            <SettingsAction
                icon={uploadIcon}
                title="Upload new song"
                description="Upload a new file to be saved in your music directory"
                enctype="multipart/form-data"
                onsubmit={handleUpload}
            >
                <UploadButton name='file' id='file' accept='.mp3, .ogg, .opus, .flac, .aac, .wav, .aiff, .m4a' placeholder='Choose audio file'/>
            </SettingsAction>
        </div>
    </SettingsGroup>

    <SettingsGroup title="Maintenance">
        <div class="rounded-md border border-border overflow-hidden divide-y divide-border">
            {#each maintenanceTasks as task (task.title)}
                <SettingsAction {...task}/>
            {/each}
        </div>
    </SettingsGroup>
</div>
