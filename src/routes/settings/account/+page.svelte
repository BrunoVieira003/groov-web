<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import SettingsGroup from "$lib/components/settings/settings-group.svelte";
    import { authClient } from "$lib/plugins/authClient";

    let user = $derived(page.data.session?.user)

    let loading = $state(false)

    async function logout() {
        loading = true

        await authClient.signOut()

        await goto("/", { invalidateAll: true })
    }
</script>

<div class="mb-8">
    <h2 class="text-3xl text-heading">Account</h2>
    <p class="text-legend">The account this browser is signed in with</p>
</div>

<div class="flex flex-col gap-8">
    {#if user}
        <SettingsGroup title="Session" description="Signing out clears the session on this device only">
            <div class="flex not-sm:flex-col gap-4 items-stretch justify-between p-4 bg-surface rounded-lg">
                <div>
                    <p class="font-semibold text-heading">{user.name}</p>
                    <p class="text-sm text-legend">{user.email}</p>
                    {#if page.data.admin}
                        <p class="text-xs text-accent mt-1">Admin</p>
                    {/if}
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
    {:else}
        <SettingsGroup title="Session" description="Sign in to create and manage your own playlists">
            <div class="flex not-sm:flex-col gap-4 items-stretch justify-between p-4 bg-surface rounded-lg">
                <div>
                    <p class="font-semibold text-heading">Not signed in</p>
                    <p class="text-sm text-legend">Listening works without an account</p>
                </div>

                <div class="flex not-sm:flex-col gap-2">
                    <a href="/login" class="btn btn-primary not-sm:w-full">Sign in</a>
                    <a href="/sign-up" class="btn btn-secondary not-sm:w-full">Create account</a>
                </div>
            </div>
        </SettingsGroup>
    {/if}
</div>
