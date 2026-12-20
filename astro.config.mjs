// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages project URL. Change both if the repo is renamed or a custom domain is added.
	site: 'https://sourabh053.github.io',

	base: '/solid-octo-barnacle',
	trailingSlash: 'always',

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [sitemap()],
});
