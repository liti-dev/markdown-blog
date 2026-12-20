<script lang="ts">
	import type { Post } from '$lib/types'
	import { isGrown } from '$lib/utils'
	import GrowIcon from './GrowIcon.svelte'

	let { posts }: { posts: Pick<Post, 'slug' | 'title' | 'status'>[] } = $props()
</script>

{#if posts.length > 0}
	<h2>Growing nearby</h2>
	<ul>
		{#each posts as post (post.slug)}
			<li>
				<a href="/{post.slug}">
					<GrowIcon name={isGrown(post) ? 'tree' : 'plant'} />
					{post.title}
				</a>
			</li>
		{/each}
	</ul>
{/if}

<style>
	ul {
		display: grid;
		gap: var(--space-4);
	}

	a {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 0.625rem;
		color: var(--muted);
		font-size: var(--text-base);
		line-height: 1.45;
		transition: color 0.2s ease-out;

		&:hover,
		&:focus-visible {
			--grown: 0%;
			--grow-time: var(--time-open);
			color: var(--ink);
		}
	}
</style>
