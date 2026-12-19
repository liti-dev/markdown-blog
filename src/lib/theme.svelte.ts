import { MediaQuery } from 'svelte/reactivity'
import { browser } from '$app/environment'

type Scheme = 'light' | 'dark'

// The visitor's own choice wins; until they make one, the device decides
class Theme {
	#chosen = $state<Scheme | null>(browser ? (localStorage.getItem('color-scheme') as Scheme) : null)
	#deviceDark = new MediaQuery('(prefers-color-scheme: dark)', false)

	current: Scheme = $derived(this.#chosen ?? (this.#deviceDark.current ? 'dark' : 'light'))

	toggle = () => {
		const scheme = this.current === 'dark' ? 'light' : 'dark'
		document.documentElement.setAttribute('color-scheme', scheme)
		localStorage.setItem('color-scheme', scheme)
		this.#chosen = scheme
	}
}

export const theme = new Theme()
