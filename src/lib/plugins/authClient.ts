import { env } from "$env/dynamic/public"
import { createAuthClient } from "better-auth/svelte"

export const authClient = createAuthClient({
    baseURL: env.PUBLIC_API_URL ?? "",
    fetchOptions: {
        // the API lives on another origin, so the session cookie only travels when credentials are included
        credentials: "include"
    }
})

/** Reachable without a session; every other route sends the visitor to /login */
export const PUBLIC_ROUTES = ["/login", "/sign-up"]
