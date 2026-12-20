<script lang="ts">
    import { type Snippet } from "svelte";
    import { page } from "$app/state";
    import PageHeader from "$lib/components/page-header.svelte";
    import libraryIcon from "$lib/assets/icons/library.svg?raw"
    import appearanceIcon from "$lib/assets/icons/appearance.svg?raw"
    import accountIcon from "$lib/assets/icons/artist.svg?raw"

    let { children }: { children: Snippet } = $props()

    let tabs = $derived([
        { href: "/settings/appearance", label: "Appearance", icon: appearanceIcon },
        ...(page.data.admin
            ? [{ href: "/settings/library", label: "Library", icon: libraryIcon }]
            : []),
        { href: "/settings/account", label: "Account", icon: accountIcon },
    ])
</script>

<PageHeader title="Settings"/>

<div class="flex not-sm:flex-col w-full gap-4">
    <nav class="flex sm:flex-col gap-2 p-2 h-fit sm:sticky top-0 border border-border rounded-lg">
        {#each tabs as tab (tab.href)}
            <a
                href={tab.href}
                aria-current={page.url.pathname === tab.href ? "page" : undefined}
                class="flex items-center gap-2 px-3 py-4 rounded-lg text-subheading transition-colors hover:bg-bg-hover hover:text-heading aria-[current=page]:bg-bg-active aria-[current=page]:text-heading"
            >
                <div class="size-6">{@html tab.icon}</div>
                {tab.label}
            </a>
        {/each}
    </nav>

    <div class="p-4 border border-border rounded-lg w-full">
        {@render children()}
    </div>
</div>
