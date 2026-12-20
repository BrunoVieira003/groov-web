import { env } from "$env/dynamic/public"
import { adminClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/svelte"

export const authClient = createAuthClient({
    baseURL: env.PUBLIC_API_URL ?? "",
    fetchOptions: {
        credentials: "include"
    },
    plugins: [
        adminClient()
    ]
})

export const AUTH_ROUTES = ["/login", "/sign-up"]

const MEMBER_ROUTES = ["/playlists"]

const ADMIN_ROUTES = ["/settings/library"]

const matches = (pathname: string, routes: string[]) =>
    routes.some((route) => pathname === route || pathname.startsWith(`${route}/`))

export const isAuthRoute = (pathname: string) => AUTH_ROUTES.includes(pathname)

export const isMemberRoute = (pathname: string) => matches(pathname, MEMBER_ROUTES)

export const isAdminRoute = (pathname: string) => matches(pathname, ADMIN_ROUTES)

export const isAdmin = (role?: string | null) => role === 'admin'
