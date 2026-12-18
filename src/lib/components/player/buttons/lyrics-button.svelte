<script lang="ts">
    import { goto } from '$app/navigation';
    import lyricsIcon from '$lib/assets/icons/lyrics.svg?raw'
    import { view } from '$lib/state/view.svelte';

    function gotoLyrics(){
        view.mode = 'default'
        goto('/lyrics')
    }
</script>

<button class="btn-icon" title="Lyrics" onclick={gotoLyrics}>
    <div class="size-6">{@html lyricsIcon}</div>
</button>
