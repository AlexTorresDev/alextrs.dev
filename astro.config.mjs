// @ts-check
import { defineConfig } from 'astro/config'

import sitemap from '@astrojs/sitemap'
import preact from '@astrojs/preact'
import { VitePWA } from 'vite-plugin-pwa'
import { manifest, seoConfig } from './utils/seoConfig'
import tailwindcss from '@tailwindcss/vite'
import { defaultLang, languages } from './src/i18n/ui'
import mdx from '@astrojs/mdx'

export default defineConfig({
	i18n: {
		locales: Object.keys(languages),
		defaultLocale: defaultLang
	},
	site: seoConfig.baseURL,
	integrations: [sitemap(), preact(), mdx()],
	vite: {
		plugins: [
			VitePWA({
				registerType: 'autoUpdate',
				manifest,
				workbox: {
					globDirectory: 'dist',
					globPatterns: [
						'**/*.{js,css,svg,png,jpg,jpeg,gif,webp,woff,woff2,ttf,eot,ico}'
					],
					navigateFallback: null
				}
			}),
			tailwindcss()
		]
	}
})
