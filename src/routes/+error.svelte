<script lang="ts">
	import { page } from '$app/state'
	import Me from '$lib/components/Me.svelte'
</script>

<div class="error">
	<Me pose="running" />
	<h1>{page.status}</h1>
	<p>{page.error?.message}</p>
	<a href="/">Back to home</a>
</div>

<style>
	.error {
		height: 100%;
		display: grid;
		place-content: center;
		gap: var(--space-3);
		justify-items: center;
		text-align: center;
	}

	p {
		color: var(--muted);
	}

	a {
		text-decoration: underline;
		text-decoration-color: var(--line-strong);
		text-underline-offset: 4px;

		&:hover {
			text-decoration-color: currentColor;
		}
	}
</style>
