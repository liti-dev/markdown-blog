<script lang="ts">
	import { page } from '$app/state'
	import * as config from '$lib/config'
	import ThemeToggle from './ThemeToggle.svelte'

	const current = (path: string) => (page.url.pathname === path ? 'page' : undefined)
</script>

<nav>
	<a href="/" class="title">{config.title}</a>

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
		margin-inline: auto;
		padding-block: var(--space-6);
	}

	.title {
		margin-right: auto;
		font-weight: var(--weight-medium);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-5);
		font-size: var(--text-base);

		a {
			color: var(--muted);
			transition: color 0.2s ease-out;

			&:hover,
			&[aria-current] {
				color: var(--ink);
			}
		}
	}
</style>
