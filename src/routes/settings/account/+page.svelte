<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import SettingsGroup from "$lib/components/settings/settings-group.svelte";
    import { authClient } from "$lib/plugins/authClient";

    // the root layout already loaded it, so there is no second request to the API here
    let user = $derived(page.data.session?.user)

    let loading = $state(false)

    async function logout() {
        loading = true

        await authClient.signOut()

        // invalidateAll re-runs the root layout, which now finds no session
        await goto("/login", { invalidateAll: true })
    }
</script>

<div class="mb-8">
    <h2 class="text-3xl text-heading">Account</h2>
    <p class="text-legend">The account this browser is signed in with</p>
</div>

<div class="flex flex-col gap-8">
    <SettingsGroup title="Session" description="Signing out clears the session on this device only">
        <div class="flex not-sm:flex-col gap-4 items-stretch justify-between p-4 bg-surface rounded-lg">
            <div>
                <p class="font-semibold text-heading">{user?.name ?? "Unknown"}</p>
                <p class="text-sm text-legend">{user?.email ?? ""}</p>
            </div>

            <button
                type="button"
                class="btn btn-secondary not-sm:w-full"
                onclick={logout}
                disabled={loading}
            >
                {loading ? "Signing out..." : "Sign out"}
            </button>
        </div>
    </SettingsGroup>
</div>
