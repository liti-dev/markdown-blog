<script lang="ts">
	import * as config from '$lib/config'
	import Dog from '$lib/components/Dog.svelte'
	import Pagination from '$lib/components/Pagination.svelte'
	import PostList from '$lib/components/PostList.svelte'
	import SEO from '$lib/components/SEO.svelte'
	import Tag from '$lib/components/Tag.svelte'

	let { data } = $props()

	const POSTS_PER_PAGE = 10
	let currentPage = $state(1)
	let browsingTopics = $state(false)
	const totalPages = $derived(Math.ceil(data.posts.length / POSTS_PER_PAGE))
	const visiblePosts = $derived(
		data.posts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)
	)
</script>

<SEO title={config.title} description={config.description} type="website" />

<div class="home">
	<div>
		<PostList posts={visiblePosts} />

		<div class="after">
			<p>My digital garden has {data.posts.length} trees (posts)</p>
			<Pagination {totalPages} bind:currentPage />
		</div>
	</div>

	<aside>
		<div class="heading">
			<h2>Seeds I've planted</h2>
			<div class="dog"><Dog happy={browsingTopics} /></div>
		</div>
		<ul
			onpointerenter={() => (browsingTopics = true)}
			onpointerleave={() => (browsingTopics = false)}
		>
			{#each data.topics as { category, count } (category)}
				<li><Tag {category} {count} /></li>
			{/each}
		</ul>
	</aside>
</div>

<style>
	.home {
		display: grid;
		gap: var(--space-8);
		max-width: var(--width-page);
		margin-inline: auto;

		@media (min-width: 768px) {
			grid-template-columns: minmax(0, 1fr) 18rem;
			align-items: start;
		}
	}

	.after {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-5);
		margin-top: var(--space-7);
		color: var(--muted);
		font-size: var(--text-sm);
	}

	aside {
		@media (min-width: 768px) {
			position: sticky;
			top: var(--space-6);
		}

		.heading {
			position: relative;
			padding-bottom: var(--space-3);
		}

		/* Sits on the first row of chips, looking over at the posts */
		.dog {
			position: absolute;
			bottom: -1px;
			left: 11.5rem;
		}

		h2 {
			font-size: var(--text-sm);
			line-height: 1.8;
		}

		ul {
			display: flex;
			flex-wrap: wrap;
			gap: var(--space-2);
		}

		li {
			display: flex;
		}
	}
</style>
