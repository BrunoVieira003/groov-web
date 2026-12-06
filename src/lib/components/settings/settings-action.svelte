<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLFormAttributes } from "svelte/elements";

    interface Props{
        icon: string
        title: string
        description: string
        onsubmit: NonNullable<HTMLFormAttributes['onsubmit']>
        enctype?: HTMLFormAttributes['enctype']
        children?: Snippet
    }

    let { icon, title, description, onsubmit, enctype, children }: Props = $props()
</script>

<div class="flex not-sm:flex-col gap-4 items-stretch justify-between p-4 bg-surface">
    <div class="flex items-center gap-4">
        <i class="shrink-0 text-subheading p-2 border border-border rounded-lg size-10">{@html icon}</i>
        <div>
            <p class="font-semibold text-heading">{title}</p>
            <p class="text-sm text-legend line-clamp-3">{description}</p>
        </div>
    </div>
    <form method="post" class="flex not-sm:flex-col items-stretch sm:items-center gap-4" {enctype} {onsubmit}>
        {@render children?.()}
        <button type="submit" class="btn btn-secondary not-sm:w-full">Execute</button>
    </form>
</div>
