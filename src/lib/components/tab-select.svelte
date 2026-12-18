<script lang="ts" generics="ItemValue">
    interface Props{
        options: {label: string, value: ItemValue}[],
        value: ItemValue
    }

    let { options, value = $bindable() }: Props = $props()
</script>

<div class="flex justify-stretch flex-wrap w-full p-1 gap-1 border border-border rounded-lg">
    {#each options as option (option.value)}
        <button
        class="flex-1 p-2 rounded-md cursor-pointer transition-colors text-subheading hover:bg-bg-hover hover:text-heading data-[active=true]:bg-bg-active data-[active=true]:text-heading"
        data-active={value === option.value}
        onclick={() => value = option.value}
        >
            {option.label}
        </button>
    {/each}
</div>
