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

test('pin is a toggle in both cards and action buttons keep their full width', () => {
  assert.equal((client.match(/'aria-pressed': Boolean\(note\.pinnedAt\)/g) || []).length, 2, 'sidebar and inline cards both expose the pin toggle')
  assert.equal((client.match(/t\(note\.pinnedAt \? 'unpin' : 'pin'\)/g) || []).length, 2)
  assert.equal((client.match(/t\(note\.pinnedAt \? 'unpin' : 'pinTitle'\)/g) || []).length, 4)
  assert.equal((client.match(/name: note\.pinnedAt \? 'unpin' : 'pin'/g) || []).length, 2)
  assert.match(client, /\.dsn-icon-btn\{[^}]*flex:0 0 auto/)
  assert.match(client, /\.dsi-btn\{[^}]*flex:0 0 auto/)
  assert.match(client, /\.dsi-foot\{[^}]*flex-wrap:wrap/)
  assert.match(client, /\.dsn-card-actions\{[^}]*flex-wrap:wrap/)
  assert.match(client, /\.dsi-card-actions\{[^}]*flex-wrap:wrap/)
  assert.match(client, /onPin: togglePin/)
})

test('search, sort, due reminders and the recycle bin are wired into both the host and client', () => {
  const host = fs.readFileSync(path.join(root, 'index.js'), 'utf8')
  assert.match(client, /function selectVisibleNotes\(notes, query, sortMode, paletteById, t\)/)
  assert.match(client, /const SORT_MODES = \['updated_desc', 'updated_asc', 'created_desc', 'created_asc', 'title_asc', 'due_asc'\]/)
  assert.match(client, /type: 'search'/)
  assert.match(client, /className: 'dsn-sort-select'/)
  assert.match(client, /type: 'datetime-local'/)
  assert.match(client, /function dueInfo\(note, t, now = Date\.now\(\)\)/)
  assert.match(client, /function TrashView\(/)
  assert.match(client, /mutate\('restore', \{ id \}\)/)
  assert.match(client, /mutate\('purge', \{ id \}\)/)
  assert.match(client, /mutate\('emptyTrash', \{\}\)/)
  assert.match(client, /onTrash|onClick: openTrash/)
  assert.match(client, /deleteConfirm: '移到回收站？'/)
  assert.match(client, /searchPlaceholder: '搜索便签…'/)
  assert.match(client, /dueBadge: '到期：\{when\}'/)
  assert.match(client, /\.dsn-toolbar\{/)
  assert.match(client, /\.dsn-search\{/)
  assert.match(client, /\.dsn-trash-item\{/)
  assert.match(client, /\.dsn-due\[data-overdue="true"\]/)
  assert.match(host, /case 'list_trash':/)
  assert.match(host, /case 'restore':/)
  assert.match(host, /case 'purge':/)
  assert.match(host, /case 'empty_trash':/)
  assert.match(host, /if \(Object\.prototype\.hasOwnProperty\.call\(args, 'dueAt'\)\) input\.dueAt = args\.dueAt/)
  assert.match(host, /maxTrash|TRASH_LIMIT|trashTotal/)
})
