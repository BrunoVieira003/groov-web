<script lang="ts">
    import type { AlbumProps } from "./album-props";
    import Cassete from "../cassete.svelte";
    import { songQueue } from "$lib/state/queue.svelte";
    import { player } from "$lib/state/player.svelte";

    let { album }: AlbumProps = $props();
</script>

<a href="/albums/{album.id}" class="hover:brightness-115">
    <Cassete
        title={album.title}
        sidetitle={album.artist?.name}
        color={album.colors.vibrant}
        spinning={songQueue.collection?.id === album.id && !player.paused}
    />
</a>
