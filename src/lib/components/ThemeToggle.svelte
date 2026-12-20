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
		position: relative;
		width: 1.875rem;
		height: 1.875rem;
		margin: 0.4375rem -0.3125rem;
		border-radius: var(--radius-full);
		color: var(--muted);
		transition:
			background-color 0.15s ease-out,
			color 0.15s ease-out,
			transform 0.16s var(--ease-out);

		/* A larger tap area than the circle itself */
		&::after {
			content: '';
			position: absolute;
			inset: -7px;
		}

		&:hover {
			background: var(--surface);
			color: var(--ink);
		}

		&:active {
			transform: var(--press);
		}
	}
</style>
