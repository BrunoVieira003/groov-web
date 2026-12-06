import { page } from "$app/state"
import type { Attachment } from "svelte/attachments"

function section(pathname: string) {
    return pathname.split('/')[1] ?? ''
}

export const activeLink: Attachment<HTMLAnchorElement> = (element) => {
    const active = section(new URL(element.href).pathname) === section(page.url.pathname)
    element.ariaCurrent = active ? 'page' : null
    element.classList.toggle('active-link', active)
}
