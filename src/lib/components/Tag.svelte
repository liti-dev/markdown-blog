<script lang="ts">
	import { topicLabel } from '$lib/utils'
	import GrowIcon from './GrowIcon.svelte'

	let { category, count }: { category: string; count: number } = $props()

	// A topic is a plant until it has three posts
	const TREE_AT = 3
	const label = $derived(topicLabel(category))
</script>

<a
	href="/category/{category}"
	class="tag"
	aria-label="{label}, {count} {count === 1 ? 'post' : 'posts'}"
>
	<GrowIcon name={count >= TREE_AT ? 'tree' : 'plant'} />
	{label}
	<span class="count">{count}</span>
</a>

<style>
	.tag {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: var(--space-1) 0.6875rem var(--space-1) var(--space-2);
		border: 1px solid var(--line);
		border-radius: var(--radius-full);
		font-size: var(--text-xs);
		font-weight: var(--weight-medium);
		line-height: 1.4;
		white-space: nowrap;
		transition: background-color 0.15s ease-out;

		/* A larger tap area than the chip itself */
		&::after {
			content: '';
			position: absolute;
			inset: -5px -3px;
		}

		&:hover {
			background: var(--surface);
		}

		&:hover,
		&:focus-visible {
			--grown: 0%;
			--grow-time: var(--time-open);
		}
	}

	.count {
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
</style>
