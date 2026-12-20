import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { imageSizeFromFile } from 'image-size/fromFile'

const staticDir = join(import.meta.dirname, 'static')

/**
 * Writes each post image's real size into its tag, so the browser keeps the space free while it loads.
 * @returns {import('svelte/compiler').PreprocessorGroup}
 */
export function imageSizes() {
	return {
		name: 'image-sizes',
		async markup({ content, filename }) {
			if (!filename?.endsWith('.md')) return

			let code = content
			for (const [tag, src] of content.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"[^>]*>/g)) {
				const file = join(staticDir, decodeURI(src))
				if (/\s(height|style)=/.test(tag) || !existsSync(file)) continue

				const { width, height } = await imageSizeFromFile(file)
				// Browsers ignore the ratio of a width in %, so those images need it in CSS
				const size = /\swidth=/.test(tag)
					? `style="aspect-ratio: auto ${width} / ${height}"`
					: `width="${width}" height="${height}"`
				code = code.replaceAll(tag, tag.replace('<img', `<img ${size}`))
			}
			return { code }
		}
	}
}
