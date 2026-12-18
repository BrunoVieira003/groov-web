import type Song from "$lib/types/song"

class SongAction {
    /** The song a context menu was opened on */
    song = $state<Song>()
    /** Its position in the list the menu was opened from */
    trackIndex = $state(0)
    /** Song being added to a playlist; the global "Add to playlist" modal is open while this is not null */
    addToPlaylistTarget = $state<Song | null>(null)

    target = (song: Song, trackIndex: number) => {
        this.song = song
        this.trackIndex = trackIndex
    }
}

export const songAction = new SongAction()
