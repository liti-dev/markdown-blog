<script lang="ts">
	import { quintOut } from 'svelte/easing'
	import { prefersReducedMotion } from 'svelte/motion'
	import { scale } from 'svelte/transition'
	import { theme } from '$lib/theme.svelte'
	import Icon from './Icon.svelte'

	const next = $derived(theme.current === 'dark' ? 'light' : 'dark')
</script>

<button onclick={theme.toggle} aria-label="Switch to {next} mode">
	{#key next}
		<span
			in:scale={{
				start: prefersReducedMotion.current ? 1 : 0.8,
				duration: 150,
				easing: quintOut
			}}
		>
			<Icon name={next === 'light' ? 'sun' : 'moon'} />
		</span>
	{/key}
</button>

<style>
	button {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		margin-inline: -0.75rem;
		color: var(--muted);
		transition:
			color 0.2s ease-out,
			transform 0.16s var(--ease-out);

		&:hover {
			color: var(--ink);
		}

		&:active {
			transform: var(--press);
		}
	}
</style>
