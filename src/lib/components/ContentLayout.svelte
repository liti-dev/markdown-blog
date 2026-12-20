<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		children: Snippet
		side: Snippet
		/** Long text needs more room, so on tablets the side goes below it */
		article?: boolean
	}

	let { children, side, article = false }: Props = $props()
</script>

<div class="content-layout" class:article>
	<div>{@render children()}</div>
	<aside>
		<div class="side">{@render side()}</div>
	</aside>
</div>

<style>
	.content-layout {
		display: grid;
		/* Never wider than the page, so a long line of code scrolls inside its own block */
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-8);
		max-width: var(--width-page);
		margin-inline: auto;

		@media (min-width: 768px) {
			&:not(.article) {
				grid-template-columns: minmax(0, 1fr) 18rem;

				.side {
					position: sticky;
					top: calc(var(--bar) + var(--space-5));
				}
			}
		}

		@media (min-width: 1024px) {
			&.article {
				grid-template-columns: minmax(0, 1fr) 18rem;

				.side {
					position: sticky;
					top: calc(var(--bar) + var(--space-5));
				}
			}
		}
	}

	/*
	 * The side sticks only as far as its aside reaches, and beside a short list that is nowhere. So the
	 * aside runs on past the list, next to the footer, where the window is wide and tall enough.
	 */
	aside {
		@media (min-width: 1024px) and (min-height: 40rem) {
			height: calc(100% + var(--space-7) + 10rem);
		}
	}

	aside :global(h2) {
		margin-bottom: var(--space-3);
		font-size: var(--text-sm);
		line-height: 1.8;
	}
</style>
