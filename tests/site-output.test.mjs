import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import test from 'node:test'

const dist = join(import.meta.dirname, '..', 'dist')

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

test('manifest icons point to generated assets', async () => {
	const manifest = JSON.parse(
		await readFile(join(dist, 'manifest.webmanifest'), 'utf8')
	)

	assert.ok(manifest.icons.length > 0)
	for (const icon of manifest.icons) {
		await access(join(dist, icon.src.replace(/^\/+/, '')))
	}
})
