import { getPosts, getTopics } from '$lib/posts'
import { error } from '@sveltejs/kit'

export async function load({ params: { category } }) {
	const all = await getPosts()
	const posts = all.filter((post) => post.categories.some((topic) => topic === category))

	// Passing an object, since a string would not reach the page in production
	if (posts.length === 0) error(404, { message: `No posts found for category "${category}"` })

	return { posts, topics: getTopics(all), category }
}
