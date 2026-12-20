<script lang="ts">
	import { page } from '$app/state'
	import { url, title as siteTitle, author } from '$lib/config'

	interface Props {
		title: string
		description: string
		type?: 'website' | 'article'
		slug?: string
		publishedTime?: string
		tags?: string[]
		image?: string
	}

	let {
		title,
		description,
		type = 'website',
		slug = '',
		publishedTime,
		tags = [],
		image
	}: Props = $props()

	const fullUrl = $derived(page.url.pathname === '/' ? url : `${url}${page.url.pathname}`)
	const fullTitle = $derived(slug ? title : `${title} | ${siteTitle}`)

	const person = { '@type': 'Person', name: author }
	const structuredData = $derived(
		type === 'article'
			? {
					'@context': 'https://schema.org',
					'@type': 'BlogPosting',
					headline: title,
					description,
					author: person,
					datePublished: publishedTime,
					dateModified: publishedTime,
					url: fullUrl,
					mainEntityOfPage: { '@type': 'WebPage', '@id': fullUrl },
					publisher: person,
					keywords: tags.join(', ')
				}
			: {
					'@context': 'https://schema.org',
					'@type': 'Blog',
					name: siteTitle,
					description,
					url: fullUrl,
					author: person,
					publisher: person
				}
	)
	// Escaping < keeps a title from closing the script tag early
	const jsonLd = $derived(JSON.stringify(structuredData).replaceAll('<', '\\u003c'))
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={fullUrl} />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={fullUrl} />
	<meta property="og:site_name" content={siteTitle} />
	{#if image}
		<meta property="og:image" content={image} />
	{/if}
	{#if type === 'article' && publishedTime}
		<meta property="article:published_time" content={publishedTime} />
		<meta property="article:author" content={author} />
		{#each tags as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}

	<!-- Twitter -->
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{#if image}
		<meta name="twitter:image" content={image} />
	{/if}

	<!-- Structured Data -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own JSON, with < escaped -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
