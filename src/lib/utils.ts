type DateStyle = Intl.DateTimeFormatOptions['dateStyle']

export function formatDate(date: string, dateStyle: DateStyle = 'medium', locales = 'en') {
	// Safari is mad about dashes in the date
	const dateToFormat = new Date(date.replaceAll('-', '/'))
	const dateFormatter = new Intl.DateTimeFormat(locales, { dateStyle })
	return dateFormatter.format(dateToFormat)
}

/** A finished post is a tree; anything else is still growing */
export function isGrown(post: { status?: string }) {
	return post.status === 'tree'
}

/** 'green-software' reads as 'green software'; local-first keeps its hyphen */
export function topicLabel(category: string) {
	return category === 'local-first' ? category : category.replaceAll('-', ' ')
}
