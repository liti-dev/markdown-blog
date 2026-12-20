<script lang="ts">
	// A branch of hoa mai, Vietnam's yellow apricot blossom, as an underline. It grows from left to
	// right, and opens as it goes, when a parent sets --bloom: 1
	const PETAL =
		'M0 0C-3 -3 -9 -6.5 -9 -12.5C-9 -17 -5 -19.2 -2 -18.6C-1 -18.4 -.5 -18 0 -18C.5 -18 1 -18.4 2 -18.6C5 -19.2 9 -17 9 -12.5C9 -6.5 3 -3 0 0Z'
	const PETALS = [0, 72, 144, 216, 288]
	const STAMENS = 'M0-7V7M6.1-3.5L-6.1 3.5M6.1 3.5L-6.1-3.5'
	// Dots are the round ends of lines with almost no length
	const DOTS = 'M0-7.5h.01M6.5-3.75h.01M6.5 3.75h.01M0 7.5h.01M-6.5 3.75h.01M-6.5-3.75h.01'

	const flowers = [
		{ x: 20, y: 16, size: 23, turn: 12 },
		{ x: 90, y: 17.7, size: 18, turn: 40 },
		{ x: 132, y: 29, size: 15, turn: 8 },
		{ x: 196, y: 11.4, size: 24, turn: 30 }
	]
	const leaves = [
		{ x: 38, y: 12.1, turn: 74, size: 0.8 },
		{ x: 61.5, y: 18.4, turn: -8, size: 0.7 },
		{ x: 112.2, y: 23.9, turn: 100, size: 0.75 },
		{ x: 144, y: 10.9, turn: 62, size: 0.75 },
		{ x: 163, y: 15.4, turn: 98, size: 0.7 },
		{ x: 118, y: 17.6, turn: -30, size: 0.6 },
		{ x: 218, y: 1.2, turn: -38, size: 0.85 },
		{ x: 214, y: 4, turn: 24, size: 0.75 }
	]
	const buds = [
		{ x: 70, y: 26.2, turn: 104 },
		{ x: 174, y: 23.2, turn: 102 }
	]

	// Opens once the branch has reached it
	const delay = (x: number) => `--delay: ${Math.round(80 + x * 2.4)}ms`
</script>

<svg viewBox="0 0 220 40" aria-hidden="true">
	<g class="wood">
		<path
			d="M-.6 21.2C6.7 18.7 13.6 15.8 21.6 13.8C29.6 11.8 39.6 9.7 47.9 9.4C56.3 9.1 64.2 10.9 72.2 12.1C80.2 13.4 87.8 16.6 96.1 17.2C104.4 17.8 113.5 17.2 121.8 15.9C130.2 14.6 137.8 10.9 145.8 9.5C153.8 8.1 162 7.5 170 7.7C178 7.9 187.6 11 194 10.9C200.3 10.7 203.6 8.9 207.8 7C212 5.2 215.1 2.5 218.8 0.2L219.2 0.8C215.5 3.1 212.4 6.1 208.2 8C204 9.8 200.4 12 194 12.1C187.7 12.3 178 9.5 170 9.3C162 9.1 154.2 10.1 146.2 11.5C138.2 12.9 130.5 16.8 122.2 18.1C113.8 19.4 104.2 20.4 95.9 19.8C87.6 19.2 79.8 16.1 71.8 14.9C63.8 13.6 56.4 12.3 48.1 12.6C39.7 12.9 30.4 15.2 22.4 17.2C14.4 19.2 7.9 22.3 0.6 24.8Z"
		/>
		<path class="twig" d="M46 11.2C58 11.5 58 23.5 69 26" />
		<path class="twig" d="M98 18.6C109 19 114 29 131 29" />
		<path class="twig" d="M148 10C160 9.5 162 21 173 23" />
	</g>

	{#each leaves as { x, y, turn, size } (x)}
		<g transform="translate({x} {y}) rotate({turn}) scale({size})" style={delay(x)}>
			<path class="leaf opens" d="M0 0C3 -5 10 -5 15 0C10 4 3 4 0 0ZM2 0H10" />
		</g>
	{/each}

	{#each buds as { x, y, turn } (x)}
		<g transform="translate({x} {y}) rotate({turn})" style={delay(x)}>
			<path class="bud opens" d="M0 1C-4 -1 -3.8 -7.5 0 -8C3.8 -7.5 4 -1 0 1ZM0 -1V-4" />
		</g>
	{/each}

	{#each flowers as { x, y, size, turn } (x)}
		<g transform="translate({x} {y}) rotate({turn}) scale({size / 38})" style={delay(x)}>
			{#each PETALS as angle, i (angle)}
				<path class="petal" d={PETAL} style="--angle: {angle}deg; --after: {i * 40}ms" />
			{/each}
			<path class="stamens opens" d={STAMENS} />
			<path class="stamens dots opens" d={DOTS} />
		</g>
	{/each}
</svg>

<style>
	svg {
		position: absolute;
		/* Just below the letters, a little wider than they are */
		top: calc(100% - 0.3125rem);
		left: -0.375rem;
		z-index: -1;
		width: calc(100% + 0.75rem);
		max-width: none;
		overflow: visible;
		pointer-events: none;
		stroke: var(--bark);
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.wood {
		fill: var(--bark);
		stroke: none;
		clip-path: inset(-2px calc(100% * (1 - var(--bloom, 0))) -2px 0);
		transition: clip-path var(--branch-time, 0.25s) ease-in-out;
	}

	.twig {
		fill: none;
		stroke: var(--bark);
		stroke-width: 1.1;
	}

	.leaf {
		fill: var(--accent);
		stroke-width: 0.8;
	}

	.bud {
		fill: var(--petal);
		stroke-width: 0.8;
	}

	.petal {
		fill: var(--petal);
		stroke-width: 1.3;
		transform: rotate(calc(var(--angle) - 50deg * (1 - var(--bloom, 0)))) scale(var(--bloom, 0));
		transition: transform var(--bloom-time, var(--time-close)) var(--ease-out);
		transition-delay: calc((var(--delay) + var(--after)) * var(--bloom, 0));
	}

	.opens {
		transform: scale(var(--bloom, 0));
		transition: transform var(--bloom-time, var(--time-close)) var(--ease-out);
		transition-delay: calc(var(--delay) * var(--bloom, 0));
	}

	.stamens {
		stroke: var(--stamen);
		stroke-width: 1;
		transition-delay: calc((var(--delay) + 200ms) * var(--bloom, 0));
	}

	.dots {
		stroke-width: 4;
	}

	@media (prefers-reduced-motion: reduce) {
		.wood,
		.petal,
		.opens {
			transition: none;
		}
	}
</style>
