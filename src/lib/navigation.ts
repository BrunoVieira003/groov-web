import songIcon from "$lib/assets/icons/song.svg?raw"
import artistIcon from "$lib/assets/icons/artist.svg?raw"
import albumIcon from "$lib/assets/icons/album.svg?raw"
import playlistIcon from "$lib/assets/icons/playlist.svg?raw"
import settingsIcon from "$lib/assets/icons/settings.svg?raw"

export interface NavItem {
    href: string
    label: string
    icon: string
    requiresAuth?: boolean
}

export const navItems: NavItem[] = [
    { href: "/", label: "Songs", icon: songIcon },
    { href: "/artists", label: "Artists", icon: artistIcon },
    { href: "/albums", label: "Albums", icon: albumIcon },
    { href: "/playlists", label: "Playlists", icon: playlistIcon, requiresAuth: true },
    { href: "/settings/appearance", label: "Settings", icon: settingsIcon },
]

export const visibleNavItems = (signedIn: boolean) =>
    navItems.filter((item) => !item.requiresAuth || signedIn)
