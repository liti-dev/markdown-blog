import { getRelated } from '$lib/related'

// On the server only, so readers don't download every post to find the related ones
export async function load({ params }) {
	return { related: await getRelated(params.slug) }
}
