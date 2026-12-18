export type AlbumLayout = 'default' | 'cassete'
export type AudioVisualizerOptions = 'disabled' | 'bottom' | 'middle' | 'top'
export type MenuOption = 'header' | 'sidemenu'

class Settings {
    albumLayout = $state<AlbumLayout>('default')
    audioVisualizer = $state<AudioVisualizerOptions>('disabled')
    menuOption = $state<MenuOption>('header')
}

export const settings = new Settings()
