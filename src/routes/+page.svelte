<script lang="ts">
    import type { PageProps } from "./$types";
    import type { Collection } from "$lib/state/queue.svelte";
    import PlayAll from "$lib/components/buttons/play-all.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import PageHeader from "$lib/components/page-header.svelte";
    import SearchFilter from "$lib/components/search-filter.svelte";
    import { formatCount } from "$lib/formatters/count";

    let { data }: PageProps = $props()

    const collection: Collection = {type: 'library', name: 'All songs'}
</script>

<PageHeader title="Songs" subtitle={formatCount(data.songs?.length, 'song')}>
    <SearchFilter placeholder="Search song by title..."/>
</PageHeader>
<div class="flex not-sm:justify-center mb-6">
    <PlayAll tracks={data.songs || []} {collection}/>
</div>

{#if data.songs?.length}
    <SongList {collection} tracks={data.songs}/>
{:else}
    <p class="text-heading text-lg">No songs found.</p>
{/if}
