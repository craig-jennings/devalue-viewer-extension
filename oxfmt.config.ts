import { defineConfig } from 'oxfmt';

export default defineConfig({
	ignorePatterns: ['/static/', '/pnpm-lock.yaml', '/skills-lock.json'],
	printWidth: 120,
	singleQuote: true,

	sortImports: {
		customGroups: [{ groupName: 'sveltekit', elementNamePattern: ['$app/**'] }],
		groups: [['builtin', 'external'], 'subpath', 'sveltekit', 'import'],
		newlinesBetween: false,
	},

	sortTailwindcss: {},

	svelte: true,
	trailingComma: 'all',
	useTabs: true,

	overrides: [
		{
			files: ['*.yaml', '*.yml'],
			options: {
				singleQuote: false,
				useTabs: false,
			},
		},
	],
});
