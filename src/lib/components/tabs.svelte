<script lang="ts">
    import type { Snippet } from "svelte";

    interface PropsType{
        currentTab?: string
        tabs: string[]
        children: Snippet
    }

    let {currentTab = $bindable(), tabs, children}: PropsType = $props()
</script>

<div class="flex flex-col w-full justify-stretch gap-4">
    <div class="flex w-full justify-stretch items-stretch h-min">
        {#each tabs as tab (tab)}
            <button 
            class="text-lg text-subheading text-center p-2 border-b-2 border-border cursor-pointer transition-colors hover:text-heading data-[active=true]:border-legend data-[active=true]:text-heading"
            data-active={tab === currentTab}
            onclick={() => {currentTab = tab}}
            >
                {tab}
            </button>
        {/each}
        <span class="flex-1 p-2 border-b-2 border-border"></span>
    </div>
    <div>
        {@render children()}
    </div>
</div>