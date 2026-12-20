<script lang="ts">
	import { page } from '$app/state'
	import * as config from '$lib/config'
	import BlossomBranch from './BlossomBranch.svelte'
	import ThemeToggle from './ThemeToggle.svelte'

	const current = (path: string) => (page.url.pathname === path ? 'page' : undefined)
</script>

<nav>
	<a href="/" class="title">
		{config.title}
		<BlossomBranch />
	</a>

	<ul class="links">
		<li>
			<a href="/about" aria-current={current('/about')}>About</a>
		</li>
		<li>
			<a href="/now" aria-current={current('/now')}>Now</a>
		</li>
		<li>
			<a href="https://tia-nguyen-portfolio.vercel.app/" target="_blank">Portfolio</a>
		</li>
	</ul>

	<ThemeToggle />
</nav>

<style>
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1) var(--space-5);
		width: 100%;
		max-width: var(--width-page);
		/* The space above scrolls away, so it is slimmer once it sticks */
		--edge: var(--space-2);
		margin: 0 auto calc(var(--space-6) - var(--edge));
		padding-block: var(--space-6) var(--edge);
		/* Covers the full width of the window, and fades out below so text isn't cut off sharply */
		border-image: linear-gradient(var(--bg) calc(100% - 1rem), transparent) fill 0 / 0 / 0 100vw
			1rem;
		view-transition-name: site-header;

		@media (min-width: 768px) {
			--edge: var(--space-3);
		}

		/* A phone on its side has no room to spare */
		@media (min-height: 30rem) {
			position: sticky;
			top: calc(var(--edge) - var(--space-6));
			z-index: 1;
		}
	}

	.title {
		position: relative;
		isolation: isolate;
		margin-right: auto;
		font-weight: var(--weight-medium);

		&:focus-visible {
			--bloom: 1;
			--bloom-time: 0.6s;
			--branch-time: 0.7s;
		}

		@media (hover: hover) {
			&:hover {
				--bloom: 1;
				--bloom-time: 0.6s;
				--branch-time: 0.7s;
			}
		}
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) 0.125rem;
		/* Makes up for the links' own padding, so the words line up with the rest */
		margin-inline: -0.6875rem;
		font-size: var(--text-base);

		a {
			position: relative;
			display: block;
			/* As tight as the topic chips */
			padding: var(--space-1) 0.6875rem;
			border-radius: var(--radius-full);
			color: var(--muted);
			line-height: 1.4;
			transition:
				background-color 0.15s ease-out,
				color 0.15s ease-out,
				transform 0.16s var(--ease-out);

			/* A larger tap area than the background itself */
			&::after {
				content: '';
				position: absolute;
				inset: -7px 0;
			}

			&:hover,
			&[aria-current] {
				background: var(--surface);
				color: var(--ink);
			}

			&:active {
				transform: var(--press);
			}
		}
	}
</style>
