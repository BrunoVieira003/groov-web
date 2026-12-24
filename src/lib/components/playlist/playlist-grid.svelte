<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props{
        children: Snippet
    }

    let { children }: Props = $props()
</script>

<div class="grid sm:gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
    {@render children()}
</div>
