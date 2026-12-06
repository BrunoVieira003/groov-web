<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props{
        active?: boolean
        children: Snippet
    }

    let {active = $bindable(false), children}: Props = $props()
</script>

<button
    class="py-1 px-3 w-fit text-sm rounded-lg cursor-pointer transition-colors text-legend bg-surface hover:text-heading aria-pressed:bg-surface-active aria-pressed:text-heading"
    aria-pressed={active}
    onclick={() => active = !active}
>
    {@render children()}
</button>