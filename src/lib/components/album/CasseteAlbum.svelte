<script lang="ts">
    import type { AlbumProps } from "./album-props";
    import Cassete from "../cassete.svelte";
    import { songQueue } from "$lib/stores/queue";
    import { paused } from "$lib/stores/player";

    let { album }: AlbumProps = $props();
</script>

<a href="/albums/{album.id}" class="hover:brightness-115">
    <Cassete
        title={album.title}
        sidetitle={album.artist?.name}
        color={album.colors.vibrant}
        spinning={$songQueue.collection?.id === album.id && !$paused}
    />
</a>
