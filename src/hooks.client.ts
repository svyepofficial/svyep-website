import { page } from '$app/state';
import type { HandleClientError } from '@sveltejs/kit';

export const handleError: HandleClientError = ({ message }) => {
	// status is -1 until the first page has hydrated. If a script fails to load before then, SvelteKit replaces the
	// good prerendered page with +error.svelte (Google indexed the homepage that way). Never resolving keeps the HTML.
	if (page.status === -1) return new Promise(() => {});
	return { message };
};
