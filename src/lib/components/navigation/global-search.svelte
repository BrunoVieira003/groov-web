<script lang="ts">
    import { page } from "$app/state"
    import searchIcon from "$lib/assets/icons/search.svg?raw"

    let searchText = $state(page.url.searchParams.get('q'))
</script>

<form action="/search" method="get" role="search" class="w-full">
    <div class="relative text-legend focus-within:text-heading">
        <input
            type="text"
            name="q"
            bind:value={searchText}
            id="q"
            placeholder="Search..."
            aria-label="Search"
            class="input w-full pr-9"
        >
        <div class="absolute top-1/2 -translate-y-1/2 right-2 pointer-events-none">
            {@html searchIcon}
        </div>
    </div>
</form>
