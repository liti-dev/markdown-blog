<script lang="ts">
	// Letters open one after another when a parent sets --bloom: 1.
	// Split by grapheme so Vietnamese letters stay whole; the parent link carries the readable label.
	let { text }: { text: string } = $props()

	const SPREAD_MS = 320
	const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' })

	const words = $derived.by(() => {
		let index = 0
		return text.split(' ').map((word) =>
			Array.from(segmenter.segment(word), ({ segment }) => ({
				letter: segment,
				delay: Math.round((index++ / text.length) * SPREAD_MS)
			}))
		)
	})
</script>

<span aria-hidden="true">
	{#each words as word, w (w)}{w > 0 ? ' ' : ''}<span class="word"
			>{#each word as { letter, delay }, l (l)}<span class="letter" style:--delay="{delay}ms"
					>{letter}</span
				>{/each}</span
		>{/each}
</span>

<style>
	.word {
		display: inline-block;
		white-space: nowrap;
	}

	.letter {
		display: inline-block;
		transform: scale(calc(1 + 0.03 * var(--bloom, 0)));
		transform-origin: 50% 85%;
		--petal: color-mix(in oklab, currentColor calc(100% * var(--bloom, 0)), transparent);
		/* Thickens without changing the letter's width, so nothing moves */
		text-shadow:
			calc(0.18px * var(--bloom, 0)) 0 var(--petal),
			calc(-0.18px * var(--bloom, 0)) 0 var(--petal);
		transition:
			transform var(--bloom-time, var(--time-close)) var(--bloom-ease, ease-out)
				calc(var(--delay) * var(--bloom, 0)),
			text-shadow var(--bloom-time, var(--time-close)) ease-out calc(var(--delay) * var(--bloom, 0));

		@media (prefers-reduced-motion: reduce) {
			transform: none;
			transition: none;
		}
	}
</style>
