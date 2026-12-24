<script lang="ts">
    import { fly } from "svelte/transition";
    import { page } from "$app/state";
    import { activeLink } from "$lib/plugins/activeLink";
    import { visibleNavItems } from "$lib/navigation";
    import Brand from "./navigation/brand.svelte";
    import GlobalSearch from "./navigation/global-search.svelte";
    import { authClient } from "$lib/plugins/authClient";

    let items = $derived(visibleNavItems(!!page.data.session));
    let username = $derived(page.data.session?.user.name)
</script>

<div class="gutter sm:h-16 flex not-sm:flex-col justify-between gap-2 lg:gap-20 pb-2 sm:py-3 z-10 border-b border-border" transition:fly={{ duration: 200, y: -100 }}>
    <nav class="flex w-full items-center md:gap-4 not-sm:justify-between text-sm text-subheading *:hover:text-heading *:p-2 *:rounded-lg">
        <Brand />
        {#each items as item (item.href)}
            <a href={item.href} class="flex items-center gap-1" {@attach activeLink}>
                <div class="size-5">{@html item.icon}</div>
                {item.label}
            </a>
        {/each}
    </nav>
    <GlobalSearch />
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
</div>
