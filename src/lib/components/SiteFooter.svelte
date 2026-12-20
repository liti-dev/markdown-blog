<script lang="ts">
	import * as config from '$lib/config'
	import Icon, { type IconName } from './Icon.svelte'

	const links: { label: string; href: string; icon: IconName }[] = [
		{ label: 'Email', href: 'mailto:tia.nkm03@gmail.com', icon: 'envelope' },
		{ label: 'GitHub', href: 'https://github.com/liti-dev', icon: 'github' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/thuyet-ng-03/', icon: 'linkedin' },
		// Phosphor has no Bluesky logo, which is a butterfly
		{ label: 'Bluesky', href: 'https://bsky.app/profile/tia-nguyen.bsky.social', icon: 'butterfly' }
	]
</script>

<footer>
	<ul>
		{#each links as { label, href, icon } (label)}
			<li>
				<a
					{href}
					target={href.startsWith('http') ? '_blank' : undefined}
					aria-label={label}
					title={label}
				>
					<Icon name={icon} />
				</a>
			</li>
		{/each}
	</ul>
	<p>{config.title} &copy; {new Date().getFullYear()}</p>
</footer>

<style>
	footer {
		width: 100%;
		max-width: var(--width-page);
		margin-inline: auto;
		padding-block: var(--space-7);
		color: var(--muted);
		font-size: var(--text-xs);
		text-align: center;
	}

	ul {
		display: flex;
		justify-content: center;
		margin-bottom: var(--space-1);
	}

	a {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		font-size: var(--text-base);
		transition:
			color 0.2s ease-out,
			transform 0.16s var(--ease-out);

		&:hover {
			color: var(--ink);
		}

		&:active {
			transform: var(--press);
		}
	}
</style>
