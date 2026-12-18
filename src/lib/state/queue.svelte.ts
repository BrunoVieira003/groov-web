import type Song from "$lib/types/song"
import type { CollectionType } from "$lib/contexts/collection-context"
import { player } from "./player.svelte"

export type PlayModeType = 'repeat-off' | 'repeat-all' | 'repeat-one'

export interface Collection {
    id?: string
    name: string
    type: CollectionType
}

class SongQueue {
    tracks = $state<Song[]>([])
    currentIndex = $state(0)
    loopMode = $state<PlayModeType>('repeat-off')
    collection = $state<Collection>()

    playQueue = (songs: Song[], playNowIndex = 0, collection?: Collection) => {
        if (songs.length === 0) {
            return
        }

        this.tracks = songs
        this.currentIndex = playNowIndex
        if (collection) {
            this.collection = { ...collection }
        }

        player.currentSong = songs.at(playNowIndex)
    }

    nextTrack = () => this.#step(1)
    previousTrack = () => this.#step(-1)

    addToQueue = (song: Song) => {
        this.tracks.push(song)
    }

    removeFromQueue = (trackIndex: number) => {
        this.tracks.splice(trackIndex, 1)
    }

    playNext = (song: Song) => {
        this.tracks.splice(this.currentIndex + 1, 0, song)
    }

    /**
     * Moves the cursor by `delta` according to the loop mode:
     * repeat-one replays the current track, repeat-all wraps around,
     * repeat-off stops at either end.
     */
    #step(delta: number) {
        if (this.tracks.length === 0) {
            return
        }

        if (this.loopMode !== 'repeat-one') {
            const target = this.currentIndex + delta

            if (this.loopMode === 'repeat-all') {
                this.currentIndex = (target + this.tracks.length) % this.tracks.length
            } else if (target < 0 || target >= this.tracks.length) {
                return
            } else {
                this.currentIndex = target
            }
        }

        player.currentSong = this.tracks.at(this.currentIndex)
    }
}

export const songQueue = new SongQueue()
