import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import test from 'node:test'

const dist = join(import.meta.dirname, '..', 'dist')
const blogEnabled = !['false', '0'].includes(
	(process.env.PUBLIC_BLOG_ENABLED ?? 'true').toLowerCase()
)

test('English home and resume render in English', async () => {
	const home = await readFile(join(dist, 'en', 'index.html'), 'utf8')
	const resume = await readFile(join(dist, 'en', 'cv', 'index.html'), 'utf8')

	assert.match(home, /lang="en"/)
	assert.match(home, /<title>Alex Torres - Software Developer<\/title>/)
	assert.match(home, /Developer and Telematics Engineer/)
	assert.doesNotMatch(home, /Desarrollador e ingeniero telemático/)
	assert.match(resume, /Consultant/)
	assert.match(resume, /Remote/)
	assert.doesNotMatch(resume, /Consultor|En remoto|Ene 2023/)
})

test('bilingual blog routes render Markdown articles', async () => {
	const spanishIndex = await readFile(join(dist, 'blog', 'index.html'), 'utf8')
	const englishIndex = await readFile(
		join(dist, 'en', 'blog', 'index.html'),
		'utf8'
	)

	if (!blogEnabled) {
		assert.match(spanishIndex, /¡Página no encontrada!/)
		assert.match(englishIndex, /¡Página no encontrada!/)
		await assert.rejects(
			access(join(dist, 'blog', 'reusable-flutter-types', 'index.html'))
		)
		await assert.rejects(
			access(join(dist, 'en', 'blog', 'reusable-flutter-types', 'index.html'))
		)
		return
	}

	const spanishPost = await readFile(
		join(dist, 'blog', 'reusable-flutter-types', 'index.html'),
		'utf8'
	)
	const englishPost = await readFile(
		join(dist, 'en', 'blog', 'reusable-flutter-types', 'index.html'),
		'utf8'
	)

	assert.match(spanishIndex, /Cómo estructurar tipos reutilizables en Flutter/)
	assert.match(englishIndex, /How to structure reusable types in Flutter/)
	assert.match(spanishPost, /Empieza por el dominio/)
	assert.match(englishPost, /Start with the domain/)
})

test('manifest icons point to generated assets', async () => {
	const manifest = JSON.parse(
		await readFile(join(dist, 'manifest.webmanifest'), 'utf8')
	)

	assert.ok(manifest.icons.length > 0)
	for (const icon of manifest.icons) {
		await access(join(dist, icon.src.replace(/^\/+/, '')))
	}
})
