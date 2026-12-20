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
					<a href="/{post.slug}" style:view-transition-name={glide.name(post.slug)}>{post.title}</a>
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

			a {
				transform: translateX(4px);
				transition-duration: var(--time-open);
				transition-timing-function: var(--ease-out);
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

		a {
			display: inline-block;
			transition: transform var(--time-close) ease-out;

			@media (prefers-reduced-motion: reduce) {
				transform: none;
				transition: none;
			}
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
