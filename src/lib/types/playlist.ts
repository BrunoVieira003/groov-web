import type Song from "./song"

export interface Playlist{
    id?: string
    title: string
    public: boolean
    owner?: {
        id: string,
        name: string
    }
    songs: Song[]
}

export interface PlaylistSummary extends Pick<Playlist, 'id' | 'title' | 'owner'>{}