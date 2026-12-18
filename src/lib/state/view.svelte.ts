export type ViewMode = 'default' | 'full'

class View {
    mode = $state<ViewMode>('default')

    toggle = () => {
        this.mode = this.mode === 'default' ? 'full' : 'default'
    }
}

export const view = new View()
