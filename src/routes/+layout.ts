import { redirect } from "@sveltejs/kit"
import { API_URL } from "$lib"
import { authClient, PUBLIC_ROUTES } from "$lib/plugins/authClient"
import type { PlaylistSummary } from "$lib/types/playlist"
import type { LayoutLoad } from "./$types"

export const ssr = false;

/**
 * Runs on every navigation because it reads the url, which makes it the single
 * gate for the whole app. It is only a convenience though: the API is what
 * actually has to refuse unauthenticated requests.
 */
export const load: LayoutLoad = async ({ url, fetch }) => {
    const { data: session } = await authClient.getSession()
    const isPublicRoute = PUBLIC_ROUTES.includes(url.pathname)

    if (!session) {
        if (!isPublicRoute) {
            const target = encodeURIComponent(url.pathname + url.search)
            redirect(302, `/login?redirectTo=${target}`)
        }

        return { session: null, playlists: [] }
    }

    if (isPublicRoute) {
        redirect(302, "/")
    }

    try {
        const response = await fetch(`${API_URL}/playlists`, { credentials: 'include' })
        const data = await response.json() as { playlists: PlaylistSummary[] }

        return { session, playlists: data.playlists }
    } catch (e) {
        console.log(e)
        return { session, playlists: [] }
    }
}
