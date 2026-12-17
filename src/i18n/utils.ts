import { ui, defaultLang, languages, type Language } from './ui'

export function isLanguage(value: string): value is Language {
	return Object.prototype.hasOwnProperty.call(languages, value)
}

export function getLangFromUrl(url: URL) {
	const [, lang] = url.pathname.split('/')
	return isLanguage(lang) ? lang : defaultLang
}

export function getRouteWithoutLocale(url: URL) {
	const segments = url.pathname.split('/').filter(Boolean)
	const [maybeLang, ...rest] = segments

	if (isLanguage(maybeLang)) {
		return rest.join('/')
	}

	return segments.join('/')
}

export function getLocalizedPath(lang: Language, route = '') {
	const normalizedRoute = route.replace(/^\/+|\/+$/g, '')

	if (lang === defaultLang) {
		return normalizedRoute ? `/${normalizedRoute}` : '/'
	}

	return normalizedRoute ? `/${lang}/${normalizedRoute}` : `/${lang}/`
}

export function useTranslations(lang: Language) {
	return function t(key: keyof (typeof ui)[typeof defaultLang]) {
		return ui[lang][key] ?? ui[defaultLang][key]
	}
}
