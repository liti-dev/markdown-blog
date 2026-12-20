import { getPosts } from './posts'

const MAX_RELATED = 4
const LINKED = 100

/** Posts that link to this one or that it links to, then the ones sharing the most topics */
export async function getRelated(slug: string) {
	const posts = await getPosts()
	const post = posts.find((post) => post.slug === slug)
	if (!post) return []

	const texts = import.meta.glob<string>('/src/posts/*.md', {
		query: '?raw',
		import: 'default',
		eager: true
	})
	const links = (from: string, to: string) => texts[`/src/posts/${from}.md`].includes(`](/${to})`)

	// A topic only a few posts have says more than one that most posts have
	const weight = (topic: string) =>
		1 / posts.filter(({ categories }) => categories.some((category) => category === topic)).length

	return posts
		.filter((other) => other !== post)
		.map((other) => ({
			slug: other.slug,
			title: other.title,
			status: other.status,
			score:
				(links(slug, other.slug) || links(other.slug, slug) ? LINKED : 0) +
				other.categories
					.filter((topic) => post.categories.includes(topic))
					.reduce((sum, topic) => sum + weight(topic), 0)
		}))
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, MAX_RELATED)
		.map(({ slug, title, status }) => ({ slug, title, status }))
}
