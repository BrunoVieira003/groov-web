<script lang="ts">
    import { page } from "$app/state";
    import { activeLink } from "$lib/plugins/activeLink";
    import { visibleNavItems } from "$lib/navigation";
    import Brand from "./navigation/brand.svelte";
    import GlobalSearch from "./navigation/global-search.svelte";

    let items = $derived(visibleNavItems(!!page.data.session));
     let username = $derived(page.data.session?.user.name)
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
    {#if username}
        <div class="py-2 h-fit text-center">
            <a href="/settings/account" class="hover:text-heading hover:bg-bg-hover p-2 rounded-md">{username}</a>
        </div>
    {:else}
        <div class="flex gap-2">
            <a href="/sign-up" class="btn btn-secondary text-nowrap">Sign-up</a>
            <a href="/login" class="btn btn-ghost">Login</a>
        </div>
    {/if}
</nav>
