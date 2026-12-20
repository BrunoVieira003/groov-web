// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { PlaylistSummary } from "$lib/types/playlist";
import type { authClient } from "$lib/plugins/authClient";

type AuthSession = typeof authClient.$Infer.Session;

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** Loaded by the root layout, so it is available on every page */
			playlists?: PlaylistSummary[];
			/** Null only on the public routes, since every other one redirects to /login */
			session?: AuthSession | null;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
