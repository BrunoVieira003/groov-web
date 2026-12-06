<script lang="ts">
    import type { PageProps } from "./$types";
    import ArtistGrid from "$lib/components/artist/artist-grid.svelte";
    import PageHeader from "$lib/components/page-header.svelte";
    import SearchFilter from "$lib/components/search-filter.svelte";
    import { formatCount } from "$lib/formatters/count";

    let { data }: PageProps = $props()
</script>

<PageHeader title="Artists" subtitle={formatCount(data.artists?.length, 'artist')}>
    <SearchFilter placeholder="Search artist by name..."/>
</PageHeader>
<ArtistGrid artists={data.artists || []}/>
