<script lang="ts">
	import { afterNavigate } from '$app/navigation'
	import { page } from '$app/state'
	import Icon from './Icon.svelte'

	let fromGarden = false
	afterNavigate(({ from }) => {
		// A post opened from a topic goes back to that topic; a topic always goes to the whole garden
		const fromTopic = from?.route.id === '/category/[category]' && page.route.id === '/[slug]'
		fromGarden = from?.route.id === '/' || fromTopic
	})

	// Going back, not to a fresh page, keeps the reader's place in the list
	function goBack(event: MouseEvent) {
		if (!fromGarden || event.metaKey || event.ctrlKey || event.shiftKey) return
		event.preventDefault()
		history.back()
	}
</script>

<a href="/" onclick={goBack}><Icon name="arrow-left" />Back to garden</a>

<style>
	a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		margin-bottom: var(--space-5);
		color: var(--muted);
		font-size: var(--text-sm);
		transition: color 0.2s ease-out;

		&:hover {
			color: var(--ink);
		}
	}
</style>
