import type Song from "$lib/types/song"

class Player {
    /** The single <audio> element, bound by the root layout */
    element = $state<HTMLAudioElement>()
    currentSong = $state<Song>()
    currentTime = $state(0)
    duration = $state(0)
    volume = $state(1)
    paused = $state(true)

    #audioContext: AudioContext | undefined
    #analyser: AnalyserNode | undefined
    // kept alive for as long as the graph is connected
    #audioSource: MediaElementAudioSourceNode | undefined

    togglePlay = () => {
        this.paused = !this.paused

        // Media Session is missing on some webviews (e.g. WebKitGTK on the desktop client)
        if (navigator.mediaSession) {
            navigator.mediaSession.playbackState = this.paused ? 'paused' : 'playing'
        }
    }

    /** Lazily builds the Web Audio graph; null until the <audio> element exists */
    getAudioAnalyzer = () => {
        const element = this.element
        if (!element) {
            return null
        }

        if (!this.#audioContext) {
            this.#audioContext = new AudioContext()
            this.#analyser = this.#audioContext.createAnalyser()
            this.#audioSource = this.#audioContext.createMediaElementSource(element)

            this.#audioSource.connect(this.#analyser)
            this.#analyser.connect(this.#audioContext.destination)
        }

        if (this.#audioContext.state === 'suspended') {
            this.#audioContext.resume()
        }

        return this.#analyser ?? null
    }
}

export const player = new Player()
