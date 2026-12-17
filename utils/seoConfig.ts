import type { ManifestOptions } from 'vite-plugin-pwa'

export const seoConfig = {
	baseURL: 'https://alextrs.dev',
	locales: {
		es: {
			title: 'Alex Torres - Desarrollador de Software',
			description:
				'Desarrollador de Software, especializado en el desarrollo de aplicaciones web y móviles.'
		},
		en: {
			title: 'Alex Torres - Software Developer',
			description:
				'Software developer specializing in web and mobile application development.'
		}
	},
	type: 'website',
	image: {
		url: '/images/social_img.webp',
		alt: 'Alex Torres, Desarrollador',
		width: 1200,
		height: 630
	},
	siteName: 'Alex Torres Dev',
	themeColor: '#2c6f66',
	twitter: {
		card: 'summary_large_image'
	}
}

export const manifest: Partial<ManifestOptions> = {
	name: 'Alex Torres',
	short_name: 'Alex Torres',
	description: seoConfig.locales.es.description,
	theme_color: seoConfig.themeColor,
	background_color: seoConfig.themeColor,
	display: 'minimal-ui',
	lang: 'es',
	id: '/',
	start_url: '/',
	scope: '/',
	icons: [
		{
			src: '/favicon.svg',
			sizes: 'any',
			type: 'image/svg+xml',
			purpose: 'any'
		}
	]
}
