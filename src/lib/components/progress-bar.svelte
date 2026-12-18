<script lang="ts">
    interface Props{
        max: number
        min: number
        value: number
        interactive?: boolean
    }

    
    let {min, max, value = $bindable(min), interactive = false}: Props = $props()

    let progress = $derived(max > min ? Math.floor(((value - min) / (max - min)) * 100) : 0);
</script>

<div class="slider w-full h-fit">
    {#if interactive}  
        <input
        bind:value={value}
        min={min}
        max={max}
        class="range-slider bg-border"
        type="range"
        step="0.01"
        />
    {/if}
    
    <div
    class="progress bg-heading transition-all duration-50"
    style="width: {progress}%;"
    >
    </div>

    <div
    class="slider-thumb bg-heading"
    style="left: calc({progress}% - 0.5rem);"
    >
    </div>

</div>