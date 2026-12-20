<script lang="ts">
	import Icon from './Icon.svelte'

	interface Props {
		totalPages: number
		currentPage: number
	}

	let { totalPages, currentPage = $bindable() }: Props = $props()

	const pages = $derived(Array.from({ length: totalPages }, (_, i) => i + 1))

	function goToPage(page: number) {
		currentPage = page
		window.scrollTo({ top: 0 })
	}
</script>

{#if totalPages > 1}
	<nav aria-label="Blog pagination">
		<button
			onclick={() => goToPage(currentPage - 1)}
			disabled={currentPage === 1}
			aria-label="Previous page"
		>
			<Icon name="arrow-left" />
		</button>

		{#each pages as page (page)}
			{#if page === currentPage || Math.abs(page - currentPage) <= 2 || page === 1 || page === totalPages}
				<button
					onclick={() => goToPage(page)}
					aria-label="Page {page}"
					aria-current={page === currentPage ? 'page' : undefined}>{page}</button
				>
			{:else if Math.abs(page - currentPage) === 3}
				<span>…</span>
			{/if}
		{/each}

		<button
			onclick={() => goToPage(currentPage + 1)}
			disabled={currentPage === totalPages}
			aria-label="Next page"
		>
			<Icon name="arrow-right" />
		</button>
	</nav>
{/if}

<style>
	nav {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		/* Lines the first arrow up with the post icons */
		margin-left: -0.75rem;
		color: var(--muted);
		font-size: var(--text-sm);
		font-variant-numeric: tabular-nums;
	}

	button {
		display: grid;
		place-items: center;
		min-width: 2.75rem;
		height: 2.75rem;
		border-radius: var(--radius-full);
		transition:
			background-color 0.15s ease-out,
			color 0.15s ease-out;

		&:hover:not(:disabled) {
			background: var(--surface);
			color: var(--ink);
		}

		&[aria-current] {
			color: var(--ink);
			font-weight: var(--weight-medium);
		}

		&:disabled {
			opacity: 0.35;
			cursor: default;
		}
	}
</style>
