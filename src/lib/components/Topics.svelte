<script lang="ts">
	import type { Topic } from '$lib/types'
	import Dog from './Dog.svelte'
	import Me from './Me.svelte'
	import TopicChip from './TopicChip.svelte'

	let { topics, current }: { topics: Topic[]; current?: string } = $props()

	let browsing = $state(false)
</script>

<h2>Seeds I've planted</h2>
<ul
	class="topics"
	onpointerenter={() => (browsing = true)}
	onpointerleave={() => (browsing = false)}
>
	{#each topics as { category, count } (category)}
		<li><TopicChip {category} {count} current={category === current} /></li>
	{/each}
</ul>
<div class="us">
	<Me pose="sitting" />
	<Dog happy={browsing} />
</div>

<style>
	.topics {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);

		li {
			display: flex;
		}
	}

	/* Both on the same ground, the dog looking up at me */
	.us {
		display: flex;
		align-items: end;
		gap: var(--space-5);
		margin-top: var(--space-7);
	}
</style>
