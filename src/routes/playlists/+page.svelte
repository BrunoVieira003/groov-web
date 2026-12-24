<script lang="ts">
    import type { PageProps } from "./$types";
    import toast from "svelte-hot-french-toast";
    import { goto, invalidateAll } from "$app/navigation";
    import { createPlaylist } from "$lib/actions/playlist";
    import PageHeader from "$lib/components/page-header.svelte";
    import SearchFilter from "$lib/components/search-filter.svelte";
    import { formatCount } from "$lib/formatters/count";
    import addIcon from "$lib/assets/icons/add.svg?raw";
    import { page } from "$app/state";
    import PlaylistGrid from "$lib/components/playlist/playlist-grid.svelte";
    import PlaylistGridItem from "$lib/components/playlist/playlist-grid-item.svelte";
    import Chip from "$lib/components/chip.svelte";

    let { data }: PageProps = $props()

    let title = $state('')

    async function handleCreate(e?: any){
        e.preventDefault()
        const formData = new FormData(e.target)
        try{
            await createPlaylist(formData)
            toast.success('Playlist created')
            title = ''
            await invalidateAll()
        }catch(e){
            toast.error('Failed to create playlist')
        }
    }

    let isLoggedIn = $derived(Boolean(page.data.session?.session.userId))
    let userOnly = $state(false)

    function setUserOnlyFilter(userOnlyFilter: boolean){
        userOnly = userOnlyFilter
        const url = new URL(page.url)
        url.searchParams.set("userOnly", String(userOnly))

        goto(url, {replaceState: true})
    }

</script>


<PageHeader title="Playlists" subtitle={formatCount(data.playlists?.length, 'playlist')}>
    <SearchFilter placeholder="Search playlist by name..."/>
</PageHeader>

{#if isLoggedIn}
    <form method="POST" class="flex not-sm:flex-col items-stretch gap-2 mb-4" onsubmit={handleCreate}>
        <input type="text" name="title" placeholder="Your playlist name" bind:value={title} class="input w-full sm:w-72">
        <button type="submit" class="btn btn-primary gap-1 pl-2 not-sm:w-full">
            <span class="size-5">{@html addIcon}</span>
            Create
        </button>
    </form>
    <div class="mb-4">
        <Chip active={!userOnly} onclick={() => setUserOnlyFilter(false)}>All playlists</Chip>
        <Chip active={userOnly} onclick={() => setUserOnlyFilter(true)}>My playlists</Chip>
    </div>
{/if}

<PlaylistGrid>
    {#each data.playlists as playlist (playlist.id)}
        <PlaylistGridItem {playlist}/>
    {/each}
</PlaylistGrid>