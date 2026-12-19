<script lang="ts">
	import { theme } from '$lib/theme.svelte'
	import Icon from './Icon.svelte'

	const next = $derived(theme.current === 'dark' ? 'light' : 'dark')
</script>

<button onclick={theme.toggle} aria-label="Switch to {next} mode">
	<Icon name={next === 'light' ? 'sun' : 'moon'} />
</button>

<style>
	button {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		margin-inline: -0.75rem;
		color: var(--muted);
		transition: color 0.2s ease-out;

		&:hover {
			color: var(--ink);
		}
	}
</style>
