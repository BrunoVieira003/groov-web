<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props{
        title: string
        description?: string
        children: Snippet
    }

    let { title, description, children }: Props = $props()
</script>

<section class="flex flex-col gap-4">
    <div>
        <h3 class="text-xl text-heading">{title}</h3>
        {#if description}
            <p class="text-sm text-legend">{description}</p>
        {/if}
    </div>
    {@render children()}
</section>
