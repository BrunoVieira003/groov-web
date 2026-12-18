<script lang="ts">
    import Cassete from "$lib/components/cassete.svelte";
    import Marquee from "$lib/components/marquee.svelte";
    import { settings } from "$lib/state/settings.svelte";
    import emptyImage from "$lib/assets/images/empty.png";
    import TabSelect from "$lib/components/tab-select.svelte";
    import SettingsGroup from "$lib/components/settings/settings-group.svelte";
    import VisualizerBottomIcon from '$lib/assets/icons/visualizer-bottom.svg?raw'
    import VisualizerMiddleIcon from '$lib/assets/icons/visualizer-middle.svg?raw'
    import VisualizerTopIcon from '$lib/assets/icons/visualizer-top.svg?raw'
    import VisualizerDisabledIcon from '$lib/assets/icons/visualizer-disabled.svg?raw'

    const visualizerIcons = {
        disabled: VisualizerDisabledIcon,
        bottom: VisualizerBottomIcon,
        middle: VisualizerMiddleIcon,
        top: VisualizerTopIcon,
    }
</script>

<div class="mb-8">
    <h2 class="text-3xl text-heading">Appearance</h2>
    <p class="text-legend">Customize how the app looks</p>
</div>

<div class="flex flex-col gap-8">
    <SettingsGroup title="Album layout" description="Changes the style that albums are displayed">
        <TabSelect options={[
            {label: 'Default', value: 'default'},
            {label: 'Cassete', value: 'cassete'},
        ]}
        bind:value={settings.albumLayout}
        />
        <div class="min-h-81">
            {#if settings.albumLayout === "default"}
                <div class="space-y-4 p-4 rounded-md w-full sm:w-1/2 xl:w-1/4 mx-auto">
                    <img
                        src={emptyImage}
                        alt="album_cover_art"
                        class="cover w-full rounded-xl"
                    />
                    <div>
                        <div class="flex">
                            <Marquee>
                                <p class="text-nowrap text-heading font-bold">
                                    Album title
                                </p>
                            </Marquee>
                            <p class="text-legend">{new Date().getFullYear()}</p>
                        </div>
                        <Marquee>
                            <p class="text-sm text-subheading">Album artist</p>
                        </Marquee>
                    </div>
                </div>
            {:else}
                <div class="w-full sm:w-1/2 xl:w-1/3 mx-auto py-4">
                    <Cassete title="Album title" />
                </div>
            {/if}
        </div>
    </SettingsGroup>

    <hr class="text-divider">

    <SettingsGroup title="Audio visualizer" description="Change audio visualizer appearance in full view player mode">
        <TabSelect options={[
            {label: 'Disabled', value: 'disabled'},
            {label: 'Bottom', value: 'bottom'},
            {label: 'Middle', value: 'middle'},
            {label: 'Top', value: 'top'},
        ]}
        bind:value={settings.audioVisualizer}
        />
        <div class="text-heading max-w-60 mx-auto">
            {@html visualizerIcons[settings.audioVisualizer]}
        </div>
    </SettingsGroup>

    <hr class="text-divider">

    <SettingsGroup title="Menu" description="Change layout position of menu">
        <TabSelect options={[
            {label: 'Header', value: 'header'},
            {label: 'Sidemenu', value: 'sidemenu'},
        ]}
        bind:value={settings.menuOption}
        />
    </SettingsGroup>
</div>
