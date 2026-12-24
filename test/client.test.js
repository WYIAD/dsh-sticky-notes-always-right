import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8')

test('color chooser is a fixed two-column grid with a reserved checkmark slot', () => {
  assert.match(client, /\.dsn-color-choices\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/)
  const checkStyle = client.match(/\.dsn-choice-check\{([^}]*)\}/)
  assert.ok(checkStyle, 'checkmark style exists')
  assert.match(checkStyle[1], /visibility:hidden/)
  assert.match(client, /\.dsn-color-choice\[aria-pressed="true"\] \.dsn-choice-check\{visibility:visible\}/)
  assert.match(client, /\.dsn-choice-label\{[^}]*white-space:normal[^}]*-webkit-line-clamp:2/)
  assert.doesNotMatch(client, /selected \? h\('span', \{ className: 'dsn-choice-check' \}/, 'the icon slot is always rendered, never inserted on selection')
  assert.match(client, /'aria-pressed': selected/)
})

test('localized category labels are used for cards, drafts and category management', () => {
  assert.match(client, /function categoryLabel\(category, t\)/)
  assert.match(client, /promptForNote\(note, category, t, indexFile\)[\s\S]*?categoryLabel\(category, t\)/)
  assert.match(client, /const categoryName = categoryLabel\(category, t\)/)
  assert.match(client, /const displayName = categoryLabel\(category, t\)/)
  assert.match(client, /function localizedCount\(count, t\)/)
  assert.match(client, /new Intl\.RelativeTimeFormat/)
})
