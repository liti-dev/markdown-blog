<script lang="ts">
	import { onNavigate } from '$app/navigation'
	import { glide } from '$lib/glide.svelte'
	import SiteFooter from '$lib/components/SiteFooter.svelte'
	import SiteHeader from '$lib/components/SiteHeader.svelte'

	import '../app.css'

	let { children } = $props()

	onNavigate((navigation) => {
		if (!document.startViewTransition) return
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return
		// Swiping back on a phone already animates
		if (navigation.type === 'popstate' && navigation.event.hasUAVisualTransition) return

		glide.update(navigation)

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve()
				await navigation.complete
			})
		})
	})
</script>

<div class="layout">
	<SiteHeader />

	<main>
		{@render children?.()}
	</main>

	<SiteFooter />
</div>

<style>
	.layout {
		min-height: 100vh;
		max-inline-size: 1440px;
		display: grid;
		grid-template-rows: auto 1fr auto;
		grid-template-columns: minmax(0, 1fr);
		margin-inline: auto;
		padding-inline: var(--space-5);

		@media (min-width: 768px) {
			padding-inline: var(--space-7);
		}

		@media (min-width: 1440px) {
			padding-inline: var(--space-9);
		}

		main {
			padding-block: var(--space-7);
		}
	}
</style>
