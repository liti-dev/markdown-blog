<script lang="ts">
	import { onMount, type Snippet } from 'svelte'
	import { pushState } from '$app/navigation'
	import { page } from '$app/state'
	import type { Post } from '$lib/types'
	import Pagination from './Pagination.svelte'
	import PostList from './PostList.svelte'

	interface Props {
		posts: Post[]
		/** Says how many posts there are, beside the page numbers */
		summary: Snippet
	}

	let { posts, summary }: Props = $props()

	// The prerendered page holds the most a page can show; the CSS below cuts off what doesn't fit
	const MAX_POSTS = 10
	const PHONE_POSTS = 5
	let list = $state<HTMLElement>()
	let fitting = $state<number>()
	const perPage = $derived(fitting ?? MAX_POSTS)

	function measure() {
		const ul = list?.querySelector('ul')
		if (!ul) return
		const style = getComputedStyle(ul)
		const row = parseFloat(style.gridAutoRows)
		const gap = parseFloat(style.rowGap)
		// Phones have no fixed rows
		fitting = row ? Math.round((ul.clientHeight + gap) / (row + gap)) : PHONE_POSTS
	}
	onMount(measure)

	// The first post shown is kept in the browser's history, so going back from a post, or resizing
	// the window, stays at the same place in the list
	const currentPage = $derived(Math.floor((page.state.firstPost ?? 0) / perPage) + 1)
	const totalPages = $derived(Math.ceil(posts.length / perPage))
	const visiblePosts = $derived(posts.slice((currentPage - 1) * perPage, currentPage * perPage))
</script>

<div class="list" class:ready={fitting} class:paged={totalPages > 1} bind:this={list}>
	<PostList posts={visiblePosts} />
</div>

<div class="after" class:ready={fitting}>
	<p>{@render summary()}</p>
	<Pagination
		{totalPages}
		{currentPage}
		onchange={(nextPage) => pushState('', { firstPost: (nextPage - 1) * perPage })}
	/>
</div>

<style>
	/* Phones fit two posts, which is too few to browse, so they show five and scroll a little */
	.list:not(.ready) :global(li:nth-child(n + 6)) {
		@media (max-width: 767px) {
			display: none;
		}
	}

	/*
	 * On larger screens every row is equally tall, and the list is as many whole rows as fit between
	 * the header and the pagination. With several pages it keeps that height on a short last one, so the
	 * page numbers stay under the pointer.
	 * A page with something above the list gives its height as --above.
	 */
	.list :global(ul) {
		@media (min-width: 768px) {
			/* Two lines of title, one of description, the date */
			--row: 6.875rem;
			/* Header, pagination and the space around them */
			--around: 17.5rem;
			--gap: 2rem;
			--pitch: calc(var(--row) + var(--gap));
			--space: calc(100svh - var(--around) - var(--above, 0rem) + var(--gap));

			gap: var(--gap);
			grid-auto-rows: var(--row);
			--fits: calc(
				clamp(3 * var(--pitch), round(down, var(--space), var(--pitch)), 10 * var(--pitch)) -
					var(--gap)
			);
			max-height: var(--fits);
		}

		@media (min-width: 1280px) {
			--row: 5.125rem;
			--around: 15.5rem;
		}
	}

	.list.paged :global(ul) {
		@media (min-width: 768px) {
			height: var(--fits);
		}
	}

	.list:not(.ready) :global(ul) {
		@media (min-width: 768px) {
			overflow: hidden;
		}
	}

	.list :global(li p:not(.date)) {
		@media (min-width: 768px) {
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
	}

	.list :global(h2 .title) {
		@media (min-width: 768px) and (max-width: 1279px) {
			display: -webkit-box;
			width: fit-content;
			overflow: hidden;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 2;
			line-clamp: 2;
		}
	}

	.after {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-5);
		/* As tall as the page numbers, so the text stays level when they appear */
		min-height: 2.75rem;
		margin-top: var(--space-7);
		color: var(--muted);
		font-size: var(--text-sm);

		/* Here the page numbers fit beside the text on some pages only, so they always go below it */
		p {
			@media (min-width: 768px) and (max-width: 1279px) {
				flex-basis: 100%;
			}
		}
	}

	/* Its page numbers depend on the window, so they show once that is known */
	.after:not(.ready) :global(nav) {
		visibility: hidden;
	}
</style>
