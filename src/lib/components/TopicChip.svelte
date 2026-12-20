<script lang="ts">
	import { topicLabel } from '$lib/utils'
	import GrowIcon from './GrowIcon.svelte'

	interface Props {
		category: string
		count: number
		/** The topic being shown; clicking it again shows every post */
		current?: boolean
	}

	let { category, count, current = false }: Props = $props()

	// A topic is a plant until it has three posts
	const TREE_AT = 3
	const label = $derived(topicLabel(category))
</script>

<a
	href={current ? '/' : `/category/${category}`}
	class="chip"
	aria-label="{label}, {count} {count === 1 ? 'post' : 'posts'}{current
		? ' shown. Show every post'
		: ''}"
	aria-current={current ? 'page' : undefined}
>
	<GrowIcon name={count >= TREE_AT ? 'tree' : 'plant'} />
	{label}
	<span class="count">{count}</span>
</a>

<style>
	.chip {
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
		transition:
			background-color 0.15s ease-out,
			transform 0.16s var(--ease-out);

		/* A larger tap area than the chip itself */
		&::after {
			content: '';
			position: absolute;
			inset: -5px -3px;
		}

		&:hover,
		&[aria-current] {
			background: var(--surface);
		}

		&:active {
			transform: var(--press);
		}

		&:hover,
		&:focus-visible,
		&[aria-current] {
			--grown: 0%;
			--grow-time: var(--time-open);
		}
	}

	.count {
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
</style>
