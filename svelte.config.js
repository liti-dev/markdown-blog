import adapter from '@sveltejs/adapter-vercel'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'

import { mdsvex, escapeSvelte } from 'mdsvex'
import { imageSizes } from './image-sizes.js'
import { createCssVariablesTheme, createHighlighter } from 'shiki'

const langs = ['javascript', 'typescript', 'json', 'bash', 'cpp', 'css', 'html', 'svelte']

// Colors come from the --shiki-* tokens in src/app.css, so code follows light and dark
const theme = createCssVariablesTheme()

let highlighterInstance

async function getHighlighter() {
	if (!highlighterInstance) {
		highlighterInstance = await createHighlighter({
			themes: [theme],
			langs
		})
	}
	return highlighterInstance
}

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	extensions: ['.md'],
	highlight: {
		highlighter: async (code, lang = 'text') => {
			const highlighter = await getHighlighter()
			if (!langs.includes(lang)) {
				lang = 'text'
			}
			const html = escapeSvelte(highlighter.codeToHtml(code, { lang, theme: 'css-variables' }))
			return `{@html \`${html}\` }`
		}
	}
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],
	preprocess: [vitePreprocess(), mdsvex(mdsvexOptions), imageSizes()],
	vitePlugin: {
		inspector: {
			toggleKeyCombo: 'alt-shift',
			holdMode: true,
			showToggleButton: 'always',
			toggleButtonPos: 'bottom-left'
		}
	},
	kit: {
		adapter: adapter()
	}
}

export default config
