<script lang="ts">
	import { copyToClipboard } from '../utils/copy-to-clipboard';
	import { parseDevalue } from '../utils/parse-devalue';

	interface Props {
		content: string;
	}

	/* -- Runes -- */
	let { content }: Props = $props();

	let copied = $state(false);
	let copiedTimeout: ReturnType<typeof setTimeout> | undefined;

	const parsedContent = $derived.by(() => {
		const json = JSON.parse(content);
		let acc: Record<string, unknown> = {};

		for (const key in json) {
			acc[key] = parseDevalue(json[key]);
		}

		return acc;
	});

	const formattedContent = $derived(JSON.stringify(parsedContent, null, 2));

	/* -- Event Handlers -- */
	async function handleCopy() {
		await copyToClipboard(formattedContent);

		copied = true;
		clearTimeout(copiedTimeout);
		copiedTimeout = setTimeout(() => (copied = false), 1500);
	}
</script>

<div>
	<button title={copied ? 'Copied!' : 'Copy to Clipboard'} type="button" onclick={handleCopy}>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			{#if copied}
				<path d="M20 6 9 17l-5-5" />
			{:else}
				<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
				<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
			{/if}
		</svg>
	</button>

	<pre class="text-zinc-100">{formattedContent}</pre>
</div>

<style>
	button {
		background-color: var(--color-zinc-800);
		border-radius: 100vw;
		cursor: pointer;
		float: right;
		padding: 6px;
		position: sticky;
		top: 0;
		transition:
			background-color 120ms ease-out,
			filter 120ms ease-out;

		&:hover {
			background-color: var(--color-zinc-700);
		}

		&:active {
			filter: brightness(0.8);
		}
	}
</style>
