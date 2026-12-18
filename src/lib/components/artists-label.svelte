<script lang="ts">
    import { goto } from "$app/navigation";
    import { view } from "$lib/state/view.svelte";
    import Marquee from "./marquee.svelte";

    type Size = 'small' | 'default' | 'big'
    type Color = 'default' | 'colorful' | 'contrast'

    interface Props{
        artists: {id: string, name: string}[],
        size?: Size
        color?: Color
    }

    let {artists, size = 'default', color = 'default'}: Props = $props()

    const sizes: Record<Size, string> = {
        small: 'text-xs',
        default: 'text-sm',
        big: 'text-xl',
    }

    const colors: Record<Color, string> = {
        default: 'text-subheading',
        colorful: 'text-(--colorful)',
        contrast: 'text-(--colorful-muted)',
    }

    function onClickArtist(artistId: string){
        view.mode = 'default'
        goto(`/artists/${artistId}`)
    }
</script>

<Marquee>
    <div class="flex gap-1">
        {#each artists as artist (artist.id)}
        <button
        onclick={() => onClickArtist(artist.id)}
        class={["cursor-pointer hover:underline not-last:after:content-[',']", sizes[size], colors[color]]}
        >
            {artist.name}
        </button>
        {/each}
    </div>
</Marquee>
