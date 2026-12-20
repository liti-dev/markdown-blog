<script lang="ts">
	interface Props {
		backlinks: Array<{ slug: string; title: string; description: string }>
	}

	let { backlinks }: Props = $props()
</script>

{#if backlinks.length > 0}
	<section class="backlinks">
		<h2>Referenced by</h2>
		<ul>
			{#each backlinks as backlink (backlink.slug)}
				<li>
					<a href="/{backlink.slug}">
						{backlink.title}
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<style>
	.backlinks {
		margin-top: var(--space-8);
	}

	h2 {
		margin-bottom: var(--space-3);
		font-size: var(--text-base);
	}

	ul {
		display: grid;
		gap: var(--space-2);
	}

	a {
		color: var(--muted);
		transition: color 0.2s ease-out;

		&:hover {
			color: var(--ink);
		}
	}
</style>
