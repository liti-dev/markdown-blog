<script lang="ts">
	import { glide } from '$lib/glide.svelte'
	import { formatDate, isGrown, topicLabel } from '$lib/utils'
	import BackLink from '$lib/components/BackLink.svelte'
	import ContentLayout from '$lib/components/ContentLayout.svelte'
	import Icon from '$lib/components/Icon.svelte'
	import Related from '$lib/components/Related.svelte'
	import SEO from '$lib/components/SEO.svelte'

	let { data } = $props()

	const grown = $derived(isGrown(data.meta))
</script>

<SEO
	title={data.meta.title}
	description={data.meta.description}
	type="article"
	slug={data.meta.slug}
	publishedTime={data.meta.date}
	tags={data.meta.categories}
/>

<ContentLayout article>
	<BackLink />

	<article>
		<h1 style:view-transition-name={glide.name(data.meta.slug)}>{data.meta.title}</h1>
		<div class="meta">
			<span class="status">
				<Icon name={grown ? 'tree' : 'plant'} />
				{grown ? 'Full grown' : 'Still growing'}
			</span>
			<span>{formatDate(data.meta.date)}</span>
			{#each data.meta.categories as category (category)}
				<a href="/category/{category}">{topicLabel(category)}</a>
			{/each}
		</div>

		<div class="prose">
			<data.content />
		</div>
	</article>

	{#snippet side()}
		<Related posts={data.related} />
	{/snippet}
</ContentLayout>

<style>
	article {
		max-width: var(--width-reading);
	}

	/* As wide as its text, so it lines up with the title it glides from */
	h1 {
		width: fit-content;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1) 1.125rem;
		margin-block: 0.875rem 2.25rem;
		color: var(--muted);
		font-size: var(--text-sm);

		a {
			transition: color 0.2s ease-out;

			&:hover {
				color: var(--ink);
			}
		}
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.4375rem;
	}
</style>
