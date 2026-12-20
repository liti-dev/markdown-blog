<script lang="ts">
	import { topicLabel } from '$lib/utils'
	import BackLink from '$lib/components/BackLink.svelte'
	import PostList from '$lib/components/PostList.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>Posts in {data.category}</title>
	<meta
		name="description"
		content="Browse all posts about {data.category} - insights, tutorials, and thoughts on {data.category}"
	/>
</svelte:head>

<div class="reading">
	<BackLink />
	<h1>{topicLabel(data.category)}</h1>
	<PostList posts={data.posts} />
</div>

<style>
	h1 {
		margin-bottom: var(--space-7);
	}
</style>
