<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import PageHeader from "$lib/components/page-header.svelte";
    import { authClient, PUBLIC_ROUTES } from "$lib/plugins/authClient";

    let email = $state("")
    let password = $state("")
    let loading = $state(false)
    let error = $state("")

    /** Only follows same-site paths, and never lands back on a public route */
    function redirectTarget() {
        const target = page.url.searchParams.get("redirectTo")
        if (!target || !target.startsWith("/") || target.startsWith("//")) return "/"

        const pathname = target.split("?")[0] ?? "/"
        return PUBLIC_ROUTES.includes(pathname) ? "/" : target
    }

    async function login(event: SubmitEvent) {
        // without this the browser submits the form and reloads the page
        event.preventDefault()

        loading = true
        error = ""

        const { error: signInError } = await authClient.signIn.email({ email, password })

        loading = false

        if (signInError) {
            error = signInError.message ?? "Could not sign in"
            return
        }

        // invalidateAll re-runs the root layout, so it picks up the fresh session
        await goto(redirectTarget(), { invalidateAll: true })
    }
</script>

<div class="flex items-center justify-center py-10">
    <div class="w-full max-w-sm">
        <PageHeader title="Login" subtitle="Welcome back" />

        <form class="flex flex-col gap-4" onsubmit={login}>
            <label class="flex flex-col gap-1">
                <span class="text-sm text-subheading">Email</span>
                <input
                    type="email"
                    class="input"
                    bind:value={email}
                    autocomplete="email"
                    placeholder="you@example.com"
                    required
                >
            </label>

            <label class="flex flex-col gap-1">
                <span class="text-sm text-subheading">Password</span>
                <input
                    type="password"
                    class="input"
                    bind:value={password}
                    autocomplete="current-password"
                    placeholder="••••••••"
                    required
                >
            </label>

            {#if error}
                <p class="text-sm text-danger" role="alert">{error}</p>
            {/if}

            <button type="submit" class="btn btn-primary w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
            </button>

            <p class="text-sm text-legend text-center">
                No account yet?
                <a href="/sign-up" class="text-accent hover:underline">Create one</a>
            </p>
        </form>
    </div>
</div>
