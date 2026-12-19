<script lang="ts">
	// Wags while `happy` or hovered, and always finishes the wag it is in. A pat makes it hop.
	let { happy = false }: { happy?: boolean } = $props()

	let hovered = $state(false)
	let wagging = $state(false)
	let hopping = $state(false)

	$effect(() => {
		if (happy || hovered) wagging = true
	})

	function afterWag() {
		if (!happy && !hovered) wagging = false
	}
</script>

<button
	aria-label="Pat the dog"
	onpointerenter={() => (hovered = true)}
	onpointerleave={() => (hovered = false)}
	onclick={() => (hopping = true)}
>
	<svg
		viewBox="158 22 534 516"
		aria-hidden="true"
		class:hopping
		onanimationend={(event) => {
			if (event.target === event.currentTarget) hopping = false
		}}
	>
		<path
			class="tail"
			class:wagging
			onanimationiteration={afterWag}
			d="M587 373c33-28 53-83 75-123 8-14 23-8 21 12-3 23-11 38-18 58-15 40-35 65-57 82"
		/>
		<!-- far legs -->
		<path d="M322 370c6 50 12 90 16 128-8 8-14 20-6 26 13 4 30 2 36-4 10-15 10-60 18-92" />
		<path d="M438 522c12 5 27 4 40 0" />
		<!-- head, chest and near front leg -->
		<path
			d="M207 92c28-4 36-17 41-30 14-24 52-32 82-26 25 4 42 14 55 26M171 125c1 40 14 57 54 67 25 6 40 8 55 40 15 28 13 38 15 68 5 40 20 60 35 78 20 22 45 42 67 53 4 29 4 49 2 69-9 14-11 26-1 30 14 3 30 0 38-8 7-17 0-47 9-69 15 7 35 12 52 17"
		/>
		<!-- back, rump and hind leg -->
		<path
			d="M411 224c39 51 109 101 176 149M608 402c10 38 10 78-3 108-10 18-20 21-35 21h-75c-17 0-19-19-5-31 10-10 22-11 32-11-7-5-14-9-19-14-19-20-15-57 10-75"
		/>
		<path
			class="ear"
			d="M388 62c17-4 32 8 44 23 16 20 36 37 36 60 0 25-28 45-56 77-12 14-32 20-46 8-21-20-21-55-14-85 6-35 16-65 26-79 3-4 6-4 10-4z"
		/>
		<path class="solid" d="M168 122c-4-20 8-32 22-33 8-1 14 1 18 4-2 16-16 32-36 33z" />
		<ellipse class="solid eye" cx="289" cy="95" rx="11" ry="14" />
		<path d="M284 66c8-3 16-1 20 5" />
	</svg>
</button>

<style>
	button {
		display: block;
		width: 4.75rem;
	}

	svg {
		width: 100%;
		overflow: visible;
		fill: none;
		stroke: currentColor;
		stroke-width: 11;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.solid {
		fill: currentColor;
	}

	.tail {
		transform-origin: 597px 388px;
	}

	.ear {
		transform-origin: 388px 66px;
	}

	.eye {
		transform-origin: 289px 95px;
	}

	@media (prefers-reduced-motion: no-preference) {
		.eye {
			animation: blink 6s infinite;
		}

		.wagging {
			animation: wag 0.42s ease-in-out infinite;
		}

		.hopping {
			animation: hop 0.45s var(--ease-out);

			.ear {
				animation: flap 0.45s ease-out;
			}
		}
	}

	@keyframes blink {
		0%,
		96%,
		100% {
			transform: none;
		}
		98% {
			transform: scaleY(0.1);
		}
	}

	@keyframes wag {
		0%,
		100% {
			transform: none;
		}
		25% {
			transform: rotate(13deg);
		}
		75% {
			transform: rotate(-9deg);
		}
	}

	@keyframes hop {
		40% {
			transform: translateY(-9px);
		}
	}

	@keyframes flap {
		40% {
			transform: rotate(-14deg);
		}
	}
</style>
