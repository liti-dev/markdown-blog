<script lang="ts">
	import * as config from '$lib/config'
	import Garden from '$lib/components/Garden.svelte'
	import SEO from '$lib/components/SEO.svelte'

	let { data } = $props()
</script>

<SEO title={config.title} description={config.description} type="website" />

<Garden posts={data.posts} topics={data.topics} />
