<script lang="ts">
    import { page } from "$app/state";
    import { activeLink } from "$lib/plugins/activeLink";
    import { visibleNavItems } from "$lib/navigation";
    import Brand from "./navigation/brand.svelte";
    import GlobalSearch from "./navigation/global-search.svelte";

    let items = $derived(visibleNavItems(!!page.data.session));
</script>

<nav class="flex flex-col gap-1 p-2 border-r border-border text-base text-subheading *:hover:text-heading *:p-3 *:rounded-lg">
    <Brand />
    <GlobalSearch />
    {#each items as item (item.href)}
        <a href={item.href} class="flex items-center gap-2" {@attach activeLink}>
            <div class="size-5">{@html item.icon}</div>
            {item.label}
        </a>
    {/each}
</nav>
