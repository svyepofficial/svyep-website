import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte', '.md'],
			preprocess: [vitePreprocess(), mdsvex({ extensions: ['.md'] })],
			// adapter-auto picks the Vercel adapter when building on Vercel.
			adapter: adapter(),
			// Canonical and Open Graph URLs in prerendered pages are built from this origin.
			paths: { origin: 'https://www.svyep.com' }
		})
	]
});
