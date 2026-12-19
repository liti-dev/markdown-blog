import { getPosts } from '$lib/posts'
import { error } from '@sveltejs/kit'

export const config = {
	runtime: 'edge'
}

export async function load() {
	try {
		const posts = await getPosts()

		// Topics with the most posts first
		const counts = new Map<string, number>()
		for (const category of posts.flatMap((post) => post.categories)) {
			counts.set(category, (counts.get(category) ?? 0) + 1)
		}
		const topics = [...counts]
			.map(([category, count]) => ({ category, count }))
			.sort((a, b) => b.count - a.count || a.category.localeCompare(b.category))

		return { posts, topics }
	} catch (e) {
		// console.error(e)
		throw error(500, 'Failed to load posts')
	}
}
