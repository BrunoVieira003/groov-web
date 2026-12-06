<script lang="ts">
    import type { PageProps } from "./$types";
    import PageHeader from "$lib/components/page-header.svelte";
    import SearchFilter from "$lib/components/search-filter.svelte";
    import AlbumGrid from "$lib/components/album/album-grid.svelte";
    import { formatCount } from "$lib/formatters/count";

    let { data }: PageProps = $props();
</script>

<PageHeader title="Albums" subtitle={formatCount(data.albums?.length, 'album')}>
    <SearchFilter placeholder="Search album by name..."/>
</PageHeader>
<AlbumGrid albums={data.albums || []}/>
