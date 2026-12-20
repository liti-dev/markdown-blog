import { getPosts, getTopics } from '$lib/posts'
import { error } from '@sveltejs/kit'

export const config = {
	runtime: 'edge'
}

export async function load() {
	try {
		const posts = await getPosts()
		return { posts, topics: getTopics(posts) }
	} catch {
		throw error(500, 'Failed to load posts')
	}
}
