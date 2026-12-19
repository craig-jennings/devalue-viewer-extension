<script lang="ts">
	import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/svelte/resizable';
	import { requestStore } from '../stores/requests.svelte';
	import { type EnrichedRequest } from '../types/enriched-request';
	import ActiveRequest from './ActiveRequest.svelte';
	import Header from './Header.svelte';
	import RequestList from './RequestList.svelte';

	/* -- Runes -- */
	$effect(() => {
		const handleMessage = (event: MessageEvent) => {
			if (event.data.type === 'NEW_REQUEST') {
				requestStore.add(event.data.request);
			} else if (event.data.type === 'BUFFERED_REQUESTS') {
				event.data.requests.forEach((r: EnrichedRequest) => requestStore.add(r));
			}
		};

		window.addEventListener('message', handleMessage);

		return () => {
			window.removeEventListener('message', handleMessage);
		};
	});

	/* -- Event Handlers -- */
</script>

<Header />

<main>
	<Resizable class="split">
		<ResizablePanel class="panel" defaultSize="200px" minSize="120px">
			<RequestList />
		</ResizablePanel>
		<ResizableHandle aria-label="Resize request list" class="handle" />
		<ResizablePanel class="panel" minSize={30}>
			<ActiveRequest />
		</ResizablePanel>
	</Resizable>
</main>

<style>
	main {
		height: calc(100vh - var(--header-height));

		:global {
			.split {
				height: 100%;
			}

			.panel {
				min-inline-size: 0;
				overflow-y: auto;
			}

			.handle {
				background: var(--color-zinc-400);
				inline-size: 0.2rem;
				transition: background 200ms ease-out;

				&[data-hovering],
				&[data-dragging] {
					background: var(--color-zinc-300);
				}

				&:focus-visible {
					background: var(--color-blue-500);
					outline: none;
				}
			}
		}
	}
</style>
