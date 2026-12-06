<script lang="ts">
    import { activeLink } from "$lib/plugins/activeLink";
    import { navItems } from "$lib/navigation";
    import Brand from "./navigation/brand.svelte";
    import GlobalSearch from "./navigation/global-search.svelte";
</script>

<nav class="flex flex-col gap-1 p-2 border-r border-border text-base text-subheading *:hover:text-heading *:p-3 *:rounded-lg">
    <Brand />
    <GlobalSearch />
    {#each navItems as item (item.href)}
        <a href={item.href} class="flex items-center gap-2" {@attach activeLink}>
            <div class="size-5">{@html item.icon}</div>
            {item.label}
        </a>
    {/each}
</nav>
