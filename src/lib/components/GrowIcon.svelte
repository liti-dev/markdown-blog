<script lang="ts">
	import Icon from './Icon.svelte'

	// Fills up from the ground when a parent sets --grown: 0%
	let { name }: { name: 'tree' | 'plant' } = $props()
</script>

<span class="grow">
	<Icon {name} />
	<span class="fill"><Icon name="{name}-fill" /></span>
</span>

<style>
	.grow {
		position: relative;
		display: inline-flex;
		flex: none;
		color: var(--grow-color, var(--accent));
	}

	.fill {
		position: absolute;
		inset: 0;
		clip-path: inset(var(--grown, 100%) 0 0);
		transition: clip-path var(--grow-time, var(--time-close)) var(--ease-out);

		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}
</style>
