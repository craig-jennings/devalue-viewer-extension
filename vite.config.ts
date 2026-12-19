import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
	build: {
		emptyOutDir: true,
		minify: true,

		rollupOptions: {
			input: {
				devtools: resolve(__dirname, 'src/devtools.ts'),
				panel: resolve(__dirname, 'src/panel.html'),
			},

			output: {
				entryFileNames: '[name].js',
				format: 'esm',
			},
		},
	},

	plugins: [
		tailwindcss(),
		svelte(),
		viteStaticCopy({
			targets: [
				{
					src: 'manifest.json',
					dest: '.',
				},
				{
					src: 'src/devtools.html',
					dest: '.',
				},
			],
		}),
	],
});
