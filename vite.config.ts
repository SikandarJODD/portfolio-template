import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const theme = 'vesper';
const highlighter = await createHighlighter({
	themes: [theme],
	langs: ['javascript', 'typescript', 'svelte', 'python']
});
const loadedLanguages = new Set(highlighter.getLoadedLanguages());

export default defineConfig({
	plugins: [
		svelteDevtools(),
		tailwindcss(),
		mdsvex({
			extensions: ['.md'],
			highlight: (code, { lang, inline }) => {
				if (inline) return null;

				return highlighter.codeToHtml(code, {
					lang: loadedLanguages.has(lang) ? lang : 'text',
					theme,
					tabindex: false
				});
			}
		}),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter()
		})
	],
	devtools: { apply: 'serve', clientAuth: true }
});
