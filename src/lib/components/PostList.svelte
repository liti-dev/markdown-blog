<script lang="ts">
	import type { Post } from '$lib/types'
	import { formatDate, isGrown } from '$lib/utils'
	import BloomText from './BloomText.svelte'
	import GrowIcon from './GrowIcon.svelte'

	let { posts }: { posts: Post[] } = $props()
</script>

<ul>
	{#each posts as post (post.slug)}
		<li>
			<span class="icon"><GrowIcon name={isGrown(post) ? 'tree' : 'plant'} /></span>
			<div>
				<h2>
					<a href="/{post.slug}" aria-label={post.title}><BloomText text={post.title} /></a>
				</h2>
				<p>{post.description}</p>
				<p class="date">
					{formatDate(post.date)}{isGrown(post) ? '' : ', still growing'}
				</p>
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		gap: 2.125rem;
	}

	li {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 0.875rem;

		&:has(a:hover, a:focus-visible) {
			--grown: 0%;
			--grow-time: var(--time-open);
			--bloom: 1;
			--bloom-time: 0.45s;
			--bloom-ease: var(--ease-bloom);
		}
	}

	.icon {
		margin-top: var(--space-1);
	}

	h2 {
		font-size: var(--text-lg);
		line-height: 1.35;
		text-wrap: wrap;
	}

	p {
		margin-top: 3px;
		color: var(--muted);
		font-size: var(--text-base);
		line-height: 1.55;
	}

	.date {
		margin-top: 5px;
		font-size: var(--text-xs);
	}
</style>
