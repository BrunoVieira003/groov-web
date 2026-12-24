import { redirect } from "@sveltejs/kit"
import { API_URL } from "$lib"
import { authClient, isAdmin, isAdminRoute, isAuthRoute, isMemberRoute } from "$lib/plugins/authClient"
import type { PlaylistSummary } from "$lib/types/playlist"
import type { LayoutLoad } from "./$types"
import { applyParamToQuery } from "$lib/filters/listFilter"

export const ssr = false;

export const load: LayoutLoad = async ({ url, fetch }) => {
    const { data: session } = await authClient.getSession()
    const pathname = url.pathname
    const admin = isAdmin(session?.user.role)

    if (session && isAuthRoute(pathname)) {
        redirect(302, "/")
    }

    if (!session && (isMemberRoute(pathname) || isAdminRoute(pathname))) {
        const target = encodeURIComponent(pathname + url.search)
        redirect(302, `/login?redirectTo=${target}`)
    }

    if (!admin && isAdminRoute(pathname)) {
        redirect(302, "/settings/appearance")
    }

    if (!session) {
        return { session: null, admin: false, playlists: [] }
    }

    try {
        const response = await fetch(`${API_URL}/playlists?userOnly=true`, { credentials: 'include' })
        const data = await response.json() as { playlists: PlaylistSummary[] }

        return { session, admin, playlists: data.playlists }
    } catch (e) {
        console.log(e)
        return { session, admin, playlists: [] }
    }
}
