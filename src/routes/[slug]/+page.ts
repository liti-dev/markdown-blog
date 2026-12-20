import { error } from '@sveltejs/kit'

export const prerender = true

export async function load({ params, data }) {
	try {
		const post = await import(`../../posts/${params.slug}.md`)

		return {
			...data,
			content: post.default,
			meta: { ...post.metadata, slug: params.slug }
		}
	} catch {
		error(404, `Could not find post "${params.slug}"`)
	}
}
