<script lang="ts">
	import * as config from '$lib/config'
</script>

<footer>
	<div class="footer-content">
		<div class="contact">
			<a href="mailto:tia.nkm03@gmail.com">tia.nkm03@gmail.com</a>
			<a href="https://github.com/liti-dev" target="_blank">GitHub</a>
			<a href="https://www.linkedin.com/in/thuyet-ng-03/" target="_blank">LinkedIn</a>
			<a href="https://bsky.app/profile/tia-nguyen.bsky.social" target="_blank">Bluesky</a>
		</div>
		<p>{config.title} &copy; {new Date().getFullYear()}</p>
	</div>
</footer>

<style>
	footer {
		width: 100%;
		max-width: var(--width-page);
		margin-inline: auto;
		padding-block: var(--space-7);
		color: var(--muted);
		font-size: var(--text-xs);
	}

	.footer-content {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-3) var(--space-5);
	}

	.contact {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-5);

		a {
			transition: color 0.2s ease-out;

			&:hover {
				color: var(--ink);
			}
		}
	}
</style>
