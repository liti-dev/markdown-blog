import type { OnNavigate } from '@sveltejs/kit'

const isPost = (route?: string | null) => route === '/[slug]'
const isList = (route?: string | null) => route === '/' || route === '/category/[category]'

// The post whose title glides between a list and the post's own page
class Glide {
	slug = $state<string | null>(null)

	update({ from, to }: OnNavigate) {
		this.slug = null
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

		if (isList(from?.route.id) && isPost(to?.route.id)) {
			this.slug = to?.params?.slug ?? null
		} else if (isPost(from?.route.id) && isList(to?.route.id)) {
			// From further down the post, the title would fly in from far above the screen
			const title = document.querySelector('article h1')
			if (title && title.getBoundingClientRect().bottom > 0) this.slug = from?.params?.slug ?? null
		}
	}

	name = (slug?: string) => (slug && slug === this.slug ? 'post-title' : undefined)
}

export const glide = new Glide()
