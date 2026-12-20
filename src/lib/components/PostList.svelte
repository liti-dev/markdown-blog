<script lang="ts">
	import type { Post } from '$lib/types'
	import { glide } from '$lib/glide.svelte'
	import { formatDate, isGrown } from '$lib/utils'
	import GrowIcon from './GrowIcon.svelte'

	let { posts }: { posts: Post[] } = $props()
</script>

<ul>
	{#each posts as post (post.slug)}
		<li>
			<span class="icon"><GrowIcon name={isGrown(post) ? 'tree' : 'plant'} /></span>
			<div>
				<h2>
					<a href="/{post.slug}">
						<span class="title" style:view-transition-name={glide.name(post.slug)}
							>{post.title}</span
						>
					</a>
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
		position: relative;
		isolation: isolate;

		/* Reaches past the row, so the text keeps its place */
		&::before {
			content: '';
			position: absolute;
			inset: -0.875rem -1rem;
			z-index: -1;
			border-radius: var(--radius-md);
			background: var(--surface);
			opacity: 0;
			transition: opacity 0.15s ease-out;
		}

		&:has(a:hover, a:focus-visible) {
			--grown: 0%;
			--grow-time: var(--time-open);

			&::before {
				opacity: 1;
			}
		}
	}

	.icon {
		margin-top: var(--space-1);
	}

	h2 {
		font-size: var(--text-lg);
		line-height: 1.35;
		text-wrap: wrap;

		/* The link covers the whole row, up to the next one */
		a::after {
			content: '';
			position: absolute;
			inset: -1rem;
		}

		.title {
			display: inline-block;
		}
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
