<script lang="ts">
    import { view } from "$lib/state/view.svelte";
    import fullModeIcon from "$lib/assets/icons/full-mode.svg?raw"
</script>

<button onclick={view.toggle} title="Change view mode" class="btn-icon">
    <div class="size-6">{@html fullModeIcon}</div>
</button>
