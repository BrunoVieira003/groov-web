// Plain module state: nothing renders from it, it only lets a menu that is
// about to open close whichever one is already open.
let closeOpenMenu: (() => void) | null = null

export function registerOpenMenu(hide: () => void) {
    if (closeOpenMenu && closeOpenMenu !== hide) {
        closeOpenMenu()
    }

    closeOpenMenu = hide
}
