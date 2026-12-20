<script lang="ts">
	import Garden from '$lib/components/Garden.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>Posts in {data.category}</title>
	<meta
		name="description"
		content="Browse all posts about {data.category} - insights, tutorials, and thoughts on {data.category}"
	/>
</svelte:head>

{#key data.category}
	<Garden posts={data.posts} topics={data.topics} topic={data.category} />
{/key}
