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
			playlists?: PlaylistSummary[];
			session?: AuthSession | null;
			admin?: boolean;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
