<script lang="ts">
	import type { Post, Topic } from '$lib/types'
	import { topicLabel } from '$lib/utils'
	import BackLink from './BackLink.svelte'
	import ContentLayout from './ContentLayout.svelte'
	import PagedPosts from './PagedPosts.svelte'
	import Topics from './Topics.svelte'

	interface Props {
		posts: Post[]
		topics: Topic[]
		/** Shows this topic's posts only; `posts` already holds just those */
		topic?: string
	}

	let { posts, topics, topic }: Props = $props()
</script>

<ContentLayout>
	<div class:filtered={topic}>
		{#if topic}
			<BackLink />
			<h1>{topicLabel(topic)}</h1>
		{/if}

		<PagedPosts {posts}>
			{#snippet summary()}
				{#if topic}
					{posts.length}
					{posts.length === 1 ? 'tree (post)' : 'trees (posts)'} about {topicLabel(topic)}
				{:else}
					My digital garden has {posts.length} trees (posts)
				{/if}
			{/snippet}
		</PagedPosts>
	</div>

	{#snippet side()}
		<Topics {topics} current={topic} />
	{/snippet}
</ContentLayout>

<style>
	/* The back link and the heading */
	.filtered {
		--above: 6.75rem;
	}

	h1 {
		margin-bottom: var(--space-6);
		font-size: var(--text-xl);
	}
</style>
