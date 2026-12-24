import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const LOCALES = ['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
const DATE_LOCALES = {
  zh: 'zh-CN', en: 'en-US', ja: 'ja-JP', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', ru: 'ru-RU', pt: 'pt-BR',
}
const DEFAULT_KEYS = ['defaultUrgent', 'defaultImportant', 'defaultProgress', 'defaultDone', 'defaultIdea', 'defaultNote']

function readDictionaries() {
  const lines = fs.readFileSync(path.join(root, 'client.js'), 'utf8').split('\n')
  const starts = LOCALES.map(locale => {
    const index = lines.findIndex(line => line === `    const ${locale} = {`)
    assert.notEqual(index, -1, `dictionary for ${locale} is present in client.js`)
    return index
  })
  const icons = lines.findIndex(line => line === '    const ICONS = {')
  assert.notEqual(icons, -1)
  const dictionaries = {}
  for (let i = 0; i < LOCALES.length; i += 1) {
    const next = i + 1 < LOCALES.length ? starts[i + 1] : icons
    const text = lines.slice(starts[i], next).join('\n').replace(/^    const \w+ = /, 'return ')
    dictionaries[LOCALES[i]] = vm.runInNewContext(`(() => { ${text} })()`, {}, { timeout: 1000 })
  }
  return dictionaries
}

function placeholders(text) {
  return [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort().join(',')
}

test('all eight UI dictionaries have complete, aligned, non-empty strings', () => {
  const dicts = readDictionaries()
  const baseline = dicts.en
  const expectedKeys = Object.keys(baseline).sort()
  assert.equal(expectedKeys.length, 132)
  assert.ok(expectedKeys.includes('pin') && expectedKeys.includes('unpin'), 'pin/unpin keys exist')
  for (const key of ['searchPlaceholder', 'sortLabel', 'dueBadge', 'overdueBadge', 'trash', 'restore', 'emptyTrash', 'errTrashLimit', 'errInvalidDue']) {
    assert.ok(expectedKeys.includes(key), `feature key ${key} exists`)
  }
  for (const key of DEFAULT_KEYS) assert.ok(expectedKeys.includes(key), `missing baseline key ${key}`)
  assert.equal(Object.hasOwn(baseline, 'goToNoteSuffix'), false, 'obsolete concatenation suffix removed')
  for (const locale of LOCALES) {
    const dict = dicts[locale]
    assert.deepEqual(Object.keys(dict).sort(), expectedKeys, `${locale} key set matches en`)
    assert.equal(dict.dateLocale, DATE_LOCALES[locale], `${locale} dateLocale`)
    for (const key of expectedKeys) {
      assert.equal(typeof dict[key], 'string', `${locale}.${key} is a string`)
      assert.notEqual(dict[key].trim(), '', `${locale}.${key} is non-empty`)
      assert.equal(placeholders(dict[key]), placeholders(baseline[key]), `${locale}.${key} placeholders`)
    }
  }
})

test('built-in category fallback names and translated names are present in all languages', () => {
  const dicts = readDictionaries()
  for (const locale of LOCALES) {
    for (const key of DEFAULT_KEYS) {
      assert.notEqual(dicts[locale][key].trim(), '')
    }
  }
  assert.equal(dicts.zh.defaultUrgent, '紧急 · P0')
  assert.equal(dicts.en.defaultUrgent, 'Urgent · P0')
  assert.notEqual(dicts.ja.defaultUrgent, dicts.en.defaultUrgent)
})

test('plugin metadata exists for every language and points at an existing detail document', () => {
  for (const locale of LOCALES) {
    const file = path.join(root, 'locale', `${locale}.json`)
    assert.ok(fs.existsSync(file), `locale/${locale}.json exists`)
    const meta = JSON.parse(fs.readFileSync(file, 'utf8')).meta
    assert.equal(typeof meta.title, 'string')
    assert.notEqual(meta.title.trim(), '')
    assert.equal(typeof meta.description, 'string')
    assert.notEqual(meta.description.trim(), '')
    assert.ok(fs.existsSync(path.join(root, meta.detail)), `${locale} detail ${meta.detail} exists`)
  }
})
