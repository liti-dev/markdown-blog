<script lang="ts">
	import Icon from './Icon.svelte'
</script>

<a href="/"><Icon name="arrow-left" />Back to garden</a>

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
