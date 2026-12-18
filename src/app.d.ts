// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { PlaylistSummary } from "$lib/types/playlist";

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** Loaded by the root layout, so it is available on every page */
			playlists?: PlaylistSummary[];
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
