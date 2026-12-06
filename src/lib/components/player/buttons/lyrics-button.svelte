<script lang="ts">
    import { goto } from '$app/navigation';
    import lyricsIcon from '$lib/assets/icons/lyrics.svg?raw'
    import { viewMode } from '$lib/stores/viewMode';

    function gotoLyrics(){
        viewMode.set('default')
        goto('/lyrics')
    }
</script>

<button class="btn-icon" title="Lyrics" onclick={gotoLyrics}>
    <div class="size-6">{@html lyricsIcon}</div>
</button>
