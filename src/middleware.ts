import { defineMiddleware } from 'astro:middleware'
import { defaultLang } from './i18n/ui'
import { isLanguage } from './i18n/utils'

export const onRequest = defineMiddleware((context, next) => {
	const { pathname, search } = context.url

	if (
		pathname.startsWith('/_astro/') ||
		pathname.startsWith('/api/') ||
		pathname.startsWith('/favicon') ||
		pathname.startsWith('/robots.txt') ||
		pathname.startsWith('/sitemap') ||
		pathname.startsWith('/manifest') ||
		pathname.includes('.')
	) {
		return next()
	}

	if (pathname === '/') {
		return next()
	}

	const segments = pathname.split('/').filter(Boolean)
	const [maybeLocale, ...rest] = segments

	if (maybeLocale === defaultLang) {
		const canonicalPath = rest.length > 0 ? `/${rest.join('/')}` : '/'
		return context.redirect(`${canonicalPath}${search}`, 301)
	}

	if (isLanguage(maybeLocale)) {
		return next()
	}

	return next()
})
