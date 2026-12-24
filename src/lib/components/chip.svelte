<script lang="ts">
    import type { Snippet } from "svelte";
    import type { MouseEventHandler } from "svelte/elements";

    interface Props{
        active?: boolean
        onclick?: MouseEventHandler<HTMLButtonElement>
        children: Snippet
    }

    let {active = $bindable(false), children, onclick = () => active = !active }: Props = $props()
</script>

<button
    class="py-1 px-3 w-fit text-sm rounded-lg cursor-pointer transition-colors text-legend bg-surface hover:text-heading aria-pressed:bg-surface-active aria-pressed:text-heading"
    aria-pressed={active}
    {onclick}
>
    {@render children()}
</button>