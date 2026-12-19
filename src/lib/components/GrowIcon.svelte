<script lang="ts">
	import Icon from './Icon.svelte'

	// Turns green from the ground up when a parent sets --grown: 0%
	let { name }: { name: 'tree' | 'plant' } = $props()
</script>

<span class="grow">
	<span class="outline"><Icon {name} /></span>
	<span class="fill"><Icon name="{name}-fill" /></span>
</span>

<style>
	.grow {
		position: relative;
		display: inline-flex;
		flex: none;
	}

	.outline,
	.fill {
		display: inline-flex;
		transition: clip-path var(--grow-time, var(--time-close)) var(--ease-out);

		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}

	/* The outline gives way as the fill rises, so no ink shows behind the green */
	.outline {
		clip-path: inset(0 0 calc(100% - var(--grown, 100%)));
	}

	.fill {
		position: absolute;
		inset: 0;
		clip-path: inset(var(--grown, 100%) 0 0);
		color: var(--accent);
	}
</style>
