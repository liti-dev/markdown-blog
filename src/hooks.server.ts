import latinFont from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url'
import type { Handle } from '@sveltejs/kit'

// Fills in the font link in app.html. It has to come before the scripts, or the font loads after them
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%latin-font%', latinFont)
	})
