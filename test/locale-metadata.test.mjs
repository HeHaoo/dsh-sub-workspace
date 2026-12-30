import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const readJson = (relative) => JSON.parse(readFileSync(join(root, relative), 'utf8'))

test('manifest exposes localized plugin metadata and the locale client dependency', () => {
  const manifest = readJson('package.json')
  assert.equal(manifest.exports['./locale/*.json'], './locale/*.json')
  assert.ok(manifest.files.includes('locale'), 'the locale directory must be packaged')
  assert.ok(manifest.files.includes('docs'), 'localized detail documents must be packaged')
  assert.ok(
    Array.isArray(manifest.dsh?.client?.inject)
      && manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'),
    'the client half must load the host locale service',
  )
})

test('English and Chinese plugin descriptions and detail documents are both present', () => {
  const en = readJson('locale/en.json').meta
  const zh = readJson('locale/zh.json').meta
  for (const [language, meta] of [['en', en], ['zh', zh]]) {
    assert.ok(meta?.title && meta.title.length > 0, language + ' title is required')
    assert.ok(meta?.description && meta.description.length > 0, language + ' description is required')
    assert.ok(meta?.detail && existsSync(join(root, meta.detail)), language + ' detail ' + meta.detail + ' must exist')
  }
  assert.notEqual(en.description, zh.description, 'the two descriptions must be localized, not copied')
  assert.notEqual(en.detail, zh.detail, 'each language must point at its own detail document')
})
