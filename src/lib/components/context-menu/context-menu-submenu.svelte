<script lang="ts">
    import type { Snippet } from "svelte";
    import type { ClassValue } from "svelte/elements";
    import RightArrowIcon from '$lib/assets/icons/right-arrow.svg?raw'

    interface PropsType{
        children: Snippet
        label: string
        labelClass?: ClassValue
    }

    let {children, label, labelClass}: PropsType = $props()

    let active = $state(false)
</script>


<button class="relative" onmouseenter={() => active = true} onmouseleave={() => active = false}>
    <div class={["menu-item", labelClass]}>
        <p>{label}</p>
        <div class="size-4">{@html RightArrowIcon}</div>
    </div>
    {#if active}
        <div class="menu absolute right-0 top-0 translate-x-full">
            {@render children()}
        </div>
    {/if}
</button>