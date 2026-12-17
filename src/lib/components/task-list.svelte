<script lang="ts">
    import { runningTasks } from "$lib/stores/runningTasks";
    import { fade, slide } from "svelte/transition";
    import ProgressBar from "./progress-bar.svelte";
    import checkIcon from "$lib/assets/icons/check.svg?raw"
    import errorIcon from "$lib/assets/icons/error.svg?raw"
</script>

<div class="flex flex-col fixed z-40 top-20 right-4 sm:right-10 w-[calc(100%-2rem)] sm:w-100 h-fit gap-4">
    {#each $runningTasks as task (task.id)}
        <div class="flex flex-col gap-3 bg-surface h-fit w-full p-4 rounded-lg border border-border shadow-elevated" transition:slide={{axis: 'y'}}>
            <div class="flex justify-between items-center">
                <p class="text-heading">{task.label}</p>
                {#if task.status === 'done'}
                    <div transition:fade class="size-5 text-success">
                        {@html checkIcon}
                    </div>
                {:else if task.status === 'failed'}
                    <div transition:fade class="size-5 text-danger" title="Failed">
                        {@html errorIcon}
                    </div>
                {/if}
            </div>
            {#if task.status === 'running'}
                <ProgressBar min={0} max={100} bind:value={task.progress}/>
            {/if}
        </div>
    {/each}
</div>
