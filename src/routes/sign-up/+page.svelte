<script lang="ts">
    import { goto } from "$app/navigation";
    import PageHeader from "$lib/components/page-header.svelte";
    import { authClient } from "$lib/plugins/authClient";

    let email = $state("")
    let name = $state("")
    let password = $state("")
    let loading = $state(false)
    let error = $state("")

    async function signup(event: SubmitEvent) {
        event.preventDefault()

        loading = true
        error = ""

        const { error: signUpError } = await authClient.signUp.email({ email, name, password })

        loading = false

        if (signUpError) {
            error = signUpError.message ?? "Could not create the account"
            return
        }

        await goto("/", { invalidateAll: true })
    }
</script>

<div class="flex items-center justify-center py-10">
    <div class="w-full max-w-sm">
        <PageHeader title="Sign up" subtitle="Start now" />

        <form class="flex flex-col gap-4" onsubmit={signup}>
            <label class="flex flex-col gap-1">
                <span class="text-sm text-subheading">Name</span>
                <input
                    type="text"
                    class="input"
                    bind:value={name}
                    autocomplete="name"
                    placeholder="Heimdall"
                    required
                >
            </label>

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
                    autocomplete="new-password"
                    placeholder="At least 8 characters"
                    minlength={8}
                    required
                >
            </label>

            {#if error}
                <p class="text-sm text-danger" role="alert">{error}</p>
            {/if}

            <button type="submit" class="btn btn-primary w-full" disabled={loading}>
                {loading ? "Creating account..." : "Create account"}
            </button>

            <p class="text-sm text-legend text-center">
                Already have an account?
                <a href="/login" class="text-accent hover:underline">Sign in</a>
            </p>
        </form>
    </div>
</div>
