import type { Post, Topic } from '$lib/types'

export async function getPosts() {
	let posts: Post[] = []

	const paths = import.meta.glob('/src/posts/*.md', { eager: true })

	for (const path in paths) {
		const file = paths[path]
		const slug = path.split('/').at(-1)?.replace('.md', '')

		if (file && typeof file === 'object' && 'metadata' in file && slug) {
			const metadata = file.metadata as Omit<Post, 'slug'>
			const post = { ...metadata, slug } satisfies Post
			if (typeof post.published === 'boolean' && post.published) {
				posts.push(post)
			}
		}
	}

	posts = posts.sort(
		(first, second) => new Date(second.date).getTime() - new Date(first.date).getTime()
	)

	return posts
}

/** Every topic and its number of posts, most posts first */
export function getTopics(posts: Post[]): Topic[] {
	const counts = new Map<string, number>()
	for (const category of posts.flatMap((post) => post.categories)) {
		counts.set(category, (counts.get(category) ?? 0) + 1)
	}
	return [...counts]
		.map(([category, count]) => ({ category, count }))
		.sort((a, b) => b.count - a.count || a.category.localeCompare(b.category))
}
