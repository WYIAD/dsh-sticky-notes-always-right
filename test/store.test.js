import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createNoteStore, DEFAULT_PALETTE, LIMITS, StickyNotesError } from '../lib/store.js'

function withStore(run) {
  return async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsn-sticky-'))
    const filePath = path.join(dir, 'notes.json')
    try {
      await run(filePath)
    } finally {
      fs.rmSync(dir, { recursive: true, force: true })
    }
  }
}

function expectCode(fn, code) {
  assert.throws(fn, error => {
    assert.ok(error instanceof StickyNotesError)
    assert.equal(error.code, code)
    return true
  })
}

function waitForNextTimestamp() {
  return new Promise(resolve => setTimeout(resolve, 25))
}

function fixtureNote(id, updatedAt, extra = {}) {
  return {
    id,
    title: `title ${id}`,
    content: `content ${id}`,
    colorId: 'note',
    createdAt: '2020-01-01T00:00:00.000Z',
    updatedAt,
    createdBy: 'user',
    updatedBy: 'user',
    ...extra,
  }
}

function writeState(filePath, notes) {
  const at = '2020-01-01T00:00:00.000Z'
  const palette = DEFAULT_PALETTE.map(item => ({ ...item, createdAt: at, updatedAt: at }))
  fs.writeFileSync(filePath, JSON.stringify({
    version: 1,
    revision: 5,
    updatedAt: at,
    palette,
    notes,
  }, null, 2))
}

function readState(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function noteIds(state) {
  return state.notes.map(note => note.id)
}

test('fresh store has default priority categories and no notes', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const snapshot = store.snapshot()
  assert.equal(snapshot.version, 1)
  assert.equal(snapshot.revision, 0)
  assert.deepEqual(snapshot.notes, [])
  assert.deepEqual(snapshot.palette.map(item => item.id), DEFAULT_PALETTE.map(item => item.id))
  assert.equal(snapshot.palette.length, 6)
  assert.equal(JSON.parse(fs.readFileSync(filePath, 'utf8')).revision, 0)
}))

test('create, read and validate notes with user and DSH attribution', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const a = store.createNote({ title: '  今天  重点  ', content: '第一行\r\n第二行  ' }, 'user')
  assert.equal(a.note.title, '今天 重点')
  assert.equal(a.note.content, '第一行\n第二行')
  assert.equal(a.note.colorId, 'note')
  assert.equal(a.note.createdBy, 'user')
  assert.equal(a.note.updatedBy, 'user')
  assert.equal(a.state.revision, 1)
  const b = store.createNote({ content: 'DSH 写进来的提醒', colorId: 'urgent' }, 'dsh')
  assert.equal(b.note.createdBy, 'dsh')
  assert.equal(b.note.updatedBy, 'dsh')
  assert.equal(b.state.notes.length, 2)
  assert.equal(b.state.notes[0].id, b.note.id, 'newest note is first in the stack')
  assert.equal(b.state.notes[1].id, a.note.id)
  expectCode(() => store.createNote({ content: '   ' }, 'user'), 'EMPTY_CONTENT')
  expectCode(() => store.createNote({ content: 'x'.repeat(LIMITS.maxContent + 1) }, 'user'), 'CONTENT_TOO_LONG')
  expectCode(() => store.createNote({ title: 'x'.repeat(LIMITS.maxTitle + 1), content: 'ok' }, 'user'), 'TITLE_TOO_LONG')
  expectCode(() => store.createNote({ content: 'ok', colorId: 'missing' }, 'user'), 'COLOR_NOT_FOUND')
  assert.equal(store.snapshot().revision, 2, 'failed writes do not bump revision')
}))

test('editing, recoloring and pinning re-sort notes within their groups', withStore(async filePath => {
  const store = createNoteStore({ filePath })
  const first = store.createNote({ content: 'first' }, 'user')
  const second = store.createNote({ content: 'second' }, 'user')
  await waitForNextTimestamp()
  const updated = store.updateNote({ id: first.note.id, title: 'Now urgent', colorId: 'urgent' }, 'dsh')
  assert.equal(updated.note.title, 'Now urgent')
  assert.equal(updated.note.colorId, 'urgent')
  assert.equal(updated.note.updatedBy, 'dsh')
  assert.equal(updated.note.createdBy, 'user')
  assert.ok(updated.note.updatedAt > second.note.updatedAt)
  assert.deepEqual(noteIds(updated.state), [first.note.id, second.note.id])
  await waitForNextTimestamp()
  const pinned = store.updateNote({ id: first.note.id, pin: true }, 'user')
  assert.equal(typeof pinned.note.pinnedAt, 'string')
  assert.ok(pinned.note.updatedAt > updated.note.updatedAt)
  assert.equal(pinned.note.updatedBy, 'user')
  assert.deepEqual(noteIds(pinned.state), [first.note.id, second.note.id])
  expectCode(() => store.updateNote({ id: first.note.id }, 'user'), 'NOTHING_TO_UPDATE')
  expectCode(() => store.updateNote({ id: 'n_missing', content: 'x' }, 'user'), 'NOTE_NOT_FOUND')
  expectCode(() => store.updateNote({ id: first.note.id, colorId: 'missing' }, 'user'), 'COLOR_NOT_FOUND')
}))

test('delete note and category lifecycle rules', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const note = store.createNote({ content: 'tagged', colorId: 'urgent' }, 'user')
  expectCode(() => store.deleteCategory('urgent'), 'CATEGORY_IN_USE')
  store.updateNote({ id: note.note.id, colorId: 'note' }, 'user')
  const removed = store.deleteCategory('urgent')
  assert.equal(removed.state.palette.some(item => item.id === 'urgent'), false)

  const created = store.saveCategory({ name: '  本周重点  ', color: '#EC4899' }, 'user')
  assert.equal(created.category.name, '本周重点')
  assert.equal(created.category.color, '#ec4899')
  const renamed = store.saveCategory({ id: created.category.id, name: '本周 Top', color: '#06b6d4' }, 'user')
  assert.equal(renamed.category.name, '本周 Top')
  assert.equal(renamed.category.color, '#06b6d4')
  expectCode(() => store.saveCategory({ name: '   ', color: '#ffffff' }, 'user'), 'CATEGORY_NAME_EMPTY')
  expectCode(() => store.saveCategory({ name: 'x', color: 'red' }, 'user'), 'INVALID_COLOR')
  expectCode(() => store.saveCategory({ id: created.category.id }, 'user'), 'NOTHING_TO_UPDATE')
  expectCode(() => store.saveCategory({ id: 'cat_missing', name: 'x' }, 'user'), 'CATEGORY_NOT_FOUND')

  const deleted = store.deleteNote(note.note.id)
  assert.equal(deleted.id, note.note.id)
  assert.equal(deleted.state.notes.length, 0)
  expectCode(() => store.deleteNote(note.note.id), 'NOTE_NOT_FOUND')
  assert.ok(store.deleteCategory(created.category.id))
}))

test('at least one category must remain', withStore(filePath => {
  const store = createNoteStore({ filePath })
  for (const item of DEFAULT_PALETTE.slice(1)) {
    store.deleteCategory(item.id)
  }
  assert.equal(store.snapshot().palette.length, 1)
  expectCode(() => store.deleteCategory(DEFAULT_PALETTE[0].id), 'CATEGORY_MIN')
}))

test('note and category limits are enforced', withStore(filePath => {
  const store = createNoteStore({ filePath })
  for (let index = 0; index < LIMITS.maxNotes; index += 1) {
    store.createNote({ content: `note ${index}` }, 'user')
  }
  expectCode(() => store.createNote({ content: 'overflow' }, 'user'), 'NOTE_LIMIT')
  for (let index = DEFAULT_PALETTE.length; index < LIMITS.maxPalette; index += 1) {
    store.saveCategory({ name: `category ${index}`, color: `#${(index + 100).toString(16).padStart(6, '0')}` }, 'user')
  }
  expectCode(() => store.saveCategory({ name: 'overflow', color: '#abcdef' }, 'user'), 'CATEGORY_LIMIT')
}))

test('state survives reload and an unreadable file is backed up', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const note = store.createNote({ title: 'persist', content: 'keep me', colorId: 'idea' }, 'dsh')
  const saved = store.snapshot()
  const reloaded = createNoteStore({ filePath }).snapshot()
  assert.deepEqual(reloaded, saved)
  assert.equal(reloaded.revision, 1)
  assert.equal(reloaded.notes[0].id, note.note.id)
  assert.equal(reloaded.notes[0].content, 'keep me')

  fs.writeFileSync(filePath, '{ broken json', 'utf8')
  const recovered = createNoteStore({ filePath }).snapshot()
  assert.equal(recovered.revision, 0)
  assert.equal(recovered.notes.length, 0)
  const backups = fs.readdirSync(path.dirname(filePath)).filter(name => name.includes('.corrupt-'))
  assert.equal(backups.length, 1)
}))

test('writes a self-describing lookup index that follows note mutations', withStore(filePath => {
  const indexPath = path.join(path.dirname(filePath), 'index.json')
  const readIndex = () => JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  const store = createNoteStore({ filePath })

  let index = readIndex()
  assert.equal(index.schema, 'dsh-sticky-notes-index/v1')
  assert.equal(index.plugin, '@wyiad/dsh-sticky-notes-always-right')
  assert.equal(index.stateFile, path.resolve(filePath))
  assert.equal(index.revision, 0)
  assert.deepEqual(index.notes, [])

  const created = store.createNote({ title: 'old title', content: 'first line\nsecond line', colorId: 'urgent' }, 'dsh')
  const updated = store.updateNote({ id: created.note.id, title: 'new title', content: 'x'.repeat(220) }, 'user')
  index = readIndex()
  assert.equal(index.revision, updated.state.revision)
  assert.equal(index.notes.length, 1)
  const row = index.notes[0]
  assert.equal(row.id, created.note.id)
  assert.equal(row.title, 'new title')
  assert.equal(row.colorId, 'urgent')
  assert.equal(row.color, '#ef4444')
  assert.equal(row.categoryName, '紧急 · P0')
  assert.equal(row.nameKey, 'defaultUrgent')
  assert.equal(row.createdBy, 'dsh')
  assert.equal(row.updatedBy, 'user')
  assert.equal(row.excerpt.length, 180)

  const persisted = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  assert.equal(persisted.notes.find(note => note.id === row.id).content, 'x'.repeat(220))
  fs.unlinkSync(indexPath)
  createNoteStore({ filePath })
  assert.equal(readIndex().revision, 2, 'startup rebuilds a missing index from the state file')

  store.deleteNote(created.note.id)
  assert.equal(readIndex().notes.length, 0)
  assert.equal(readIndex().revision, 3)
}))

test('editing an unpinned note immediately reorders it by updatedAt', withStore(filePath => {
  writeState(filePath, [
    fixtureNote('n_was_first', '2020-01-01T00:00:00.000Z'),
    fixtureNote('n_newest', '2020-01-03T00:00:00.000Z'),
    fixtureNote('n_middle', '2020-01-02T00:00:00.000Z'),
  ])
  const store = createNoteStore({ filePath })
  assert.deepEqual(noteIds(store.snapshot()), ['n_newest', 'n_middle', 'n_was_first'])

  const edited = store.updateNote({ id: 'n_was_first', content: 'edited body' }, 'user')
  assert.deepEqual(noteIds(edited.state), ['n_was_first', 'n_newest', 'n_middle'])
  assert.ok(edited.note.updatedAt > '2020-01-03T00:00:00.000Z')
  assert.ok(edited.state.notes.every(note => !Object.hasOwn(note, 'pinnedAt')))
  assert.deepEqual(noteIds(readState(filePath)), ['n_was_first', 'n_newest', 'n_middle'])
  assert.deepEqual(noteIds(createNoteStore({ filePath }).snapshot()), ['n_was_first', 'n_newest', 'n_middle'])
}))

test('pinning writes pinnedAt and preserves it across reloads', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const created = store.createNote({ content: 'pin me' }, 'user')
  assert.equal(Object.hasOwn(created.note, 'pinnedAt'), false)
  assert.equal(Object.hasOwn(readState(filePath).notes[0], 'pinnedAt'), false)

  const pinned = store.updateNote({ id: created.note.id, pin: true }, 'user')
  const pinnedAt = pinned.note.pinnedAt
  assert.equal(typeof pinnedAt, 'string')
  assert.ok(Number.isFinite(Date.parse(pinnedAt)))
  assert.equal(pinnedAt, pinned.note.updatedAt)
  assert.equal(readState(filePath).notes.find(note => note.id === created.note.id).pinnedAt, pinnedAt)

  const reloaded = createNoteStore({ filePath }).snapshot()
  assert.deepEqual(reloaded, pinned.state)
  assert.equal(reloaded.notes[0].pinnedAt, pinnedAt)
}))

test('pinned notes stay ahead of unpinned notes with newer updatedAt', withStore(filePath => {
  writeState(filePath, [
    fixtureNote('n_newer_unpinned', '2020-01-03T00:00:00.000Z'),
    fixtureNote('n_older_pinned', '2020-01-01T00:00:00.000Z', {
      pinnedAt: '2020-01-01T00:00:00.000Z',
    }),
    fixtureNote('n_other_unpinned', '2020-01-02T00:00:00.000Z'),
  ])
  const store = createNoteStore({ filePath })
  assert.deepEqual(noteIds(store.snapshot()), ['n_older_pinned', 'n_newer_unpinned', 'n_other_unpinned'])

  const edited = store.updateNote({ id: 'n_newer_unpinned', content: 'updated much later' }, 'dsh')
  assert.deepEqual(noteIds(edited.state), ['n_older_pinned', 'n_newer_unpinned', 'n_other_unpinned'])
  assert.ok(edited.note.updatedAt > edited.state.notes[0].updatedAt)
  assert.deepEqual(noteIds(createNoteStore({ filePath }).snapshot()), ['n_older_pinned', 'n_newer_unpinned', 'n_other_unpinned'])

  const added = store.createNote({ content: 'fresh unpinned note' }, 'user')
  assert.deepEqual(noteIds(added.state), ['n_older_pinned', added.note.id, 'n_newer_unpinned', 'n_other_unpinned'])
  assert.equal(Object.hasOwn(added.note, 'pinnedAt'), false)
}))

test('pinned notes are sorted by updatedAt descending within the pinned group', withStore(filePath => {
  writeState(filePath, [
    fixtureNote('n_pin_oldest', '2020-01-01T00:00:00.000Z', {
      pinnedAt: '2020-01-10T00:00:00.000Z',
    }),
    fixtureNote('n_pin_newest', '2020-01-03T00:00:00.000Z', {
      pinnedAt: '2020-01-05T00:00:00.000Z',
    }),
    fixtureNote('n_pin_middle', '2020-01-02T00:00:00.000Z', {
      pinnedAt: '2020-02-01T00:00:00.000Z',
    }),
  ])
  const store = createNoteStore({ filePath })
  assert.deepEqual(noteIds(store.snapshot()), ['n_pin_newest', 'n_pin_middle', 'n_pin_oldest'])

  const originalPinnedAt = store.snapshot().notes.find(note => note.id === 'n_pin_oldest').pinnedAt
  const edited = store.updateNote({ id: 'n_pin_oldest', title: 'newest pinned edit' }, 'dsh')
  assert.deepEqual(noteIds(edited.state), ['n_pin_oldest', 'n_pin_newest', 'n_pin_middle'])
  assert.equal(edited.note.pinnedAt, originalPinnedAt)
  assert.deepEqual(noteIds(readState(filePath)), ['n_pin_oldest', 'n_pin_newest', 'n_pin_middle'])
  assert.deepEqual(noteIds(createNoteStore({ filePath }).snapshot()), ['n_pin_oldest', 'n_pin_newest', 'n_pin_middle'])
}))

test('repeating pin keeps the original pinnedAt', withStore(async filePath => {
  const store = createNoteStore({ filePath })
  const created = store.createNote({ content: 'pin twice' }, 'user')
  const first = store.updateNote({ id: created.note.id, pin: true }, 'user')
  await waitForNextTimestamp()
  const again = store.updateNote({ id: created.note.id, pin: true }, 'user')

  assert.equal(again.note.pinnedAt, first.note.pinnedAt)
  assert.ok(again.note.updatedAt > first.note.updatedAt)
  assert.equal(readState(filePath).notes.find(note => note.id === created.note.id).pinnedAt, first.note.pinnedAt)
  assert.equal(createNoteStore({ filePath }).snapshot().notes[0].pinnedAt, first.note.pinnedAt)
}))

test('legacy notes without pinnedAt load as unpinned and sort by updatedAt', withStore(filePath => {
  writeState(filePath, [
    fixtureNote('n_was_first_legacy', '2020-01-01T00:00:00.000Z'),
    fixtureNote('n_legacy_middle', '2020-01-02T00:00:00.000Z'),
    fixtureNote('n_invalid_pin', '2020-01-03T00:00:00.000Z', { pinnedAt: 'not-an-iso-timestamp' }),
    fixtureNote('n_rolled_calendar_pin', '2020-01-04T00:00:00.000Z', { pinnedAt: '2024-02-30T00:00:00.000Z' }),
    fixtureNote('n_non_iso_pin', '2020-01-05T00:00:00.000Z', { pinnedAt: 'Jan 1, 2020' }),
  ])
  const store = createNoteStore({ filePath })
  const snapshot = store.snapshot()
  assert.deepEqual(noteIds(snapshot), [
    'n_non_iso_pin',
    'n_rolled_calendar_pin',
    'n_invalid_pin',
    'n_legacy_middle',
    'n_was_first_legacy',
  ])
  assert.ok(snapshot.notes.every(note => !Object.hasOwn(note, 'pinnedAt')))
  assert.deepEqual(noteIds(createNoteStore({ filePath }).snapshot()), noteIds(snapshot))

  const added = store.createNote({ content: 'brand new note' }, 'user')
  assert.deepEqual(noteIds(added.state), [
    added.note.id,
    'n_non_iso_pin',
    'n_rolled_calendar_pin',
    'n_invalid_pin',
    'n_legacy_middle',
    'n_was_first_legacy',
  ])
  assert.ok(added.state.notes.every(note => !Object.hasOwn(note, 'pinnedAt')))
  assert.ok(readState(filePath).notes.every(note => !Object.hasOwn(note, 'pinnedAt')))
}))

test('equal updatedAt timestamps keep a stable deterministic order across reloads', withStore(filePath => {
  const at = '2020-01-01T00:00:00.000Z'
  writeState(filePath, [
    fixtureNote('n_b', at),
    fixtureNote('n_a', at),
    fixtureNote('n_c', at),
  ])
  const store = createNoteStore({ filePath })
  assert.deepEqual(noteIds(store.snapshot()), ['n_b', 'n_a', 'n_c'])

  store.saveCategory({ id: 'note', name: '普通 · 备注' }, 'user')
  assert.deepEqual(noteIds(readState(filePath)), ['n_b', 'n_a', 'n_c'])
  assert.deepEqual(noteIds(createNoteStore({ filePath }).snapshot()), ['n_b', 'n_a', 'n_c'])
}))

test('fresh built-in categories carry semantic name keys for the UI to localize', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const palette = store.snapshot().palette
  assert.deepEqual(Object.fromEntries(palette.map(item => [item.id, item.nameKey])), {
    urgent: 'defaultUrgent',
    important: 'defaultImportant',
    progress: 'defaultProgress',
    done: 'defaultDone',
    idea: 'defaultIdea',
    note: 'defaultNote',
  })
  assert.deepEqual(palette.map(item => item.name), DEFAULT_PALETTE.map(item => item.name))
  assert.equal(readState(filePath).palette.every(item => typeof item.nameKey === 'string'), true)
}))

test('legacy 0.3.x defaults migrate to name keys while renamed and custom categories stay literal', withStore(filePath => {
  const at = '2020-01-01T00:00:00.000Z'
  const legacyPalette = DEFAULT_PALETTE.map(item => ({
    id: item.id,
    name: item.name,
    color: item.color,
    createdAt: at,
    updatedAt: at,
  }))
  legacyPalette.find(item => item.id === 'important').name = 'Work'
  legacyPalette.find(item => item.id === 'done').name = 'Done · Confirmed'
  legacyPalette.push({
    id: 'cat_custom', name: '紧急 · P0', color: '#123456', createdAt: at, updatedAt: at,
  })
  fs.writeFileSync(filePath, JSON.stringify({ version: 1, revision: 4, updatedAt: at, palette: legacyPalette, notes: [] }, null, 2))

  const store = createNoteStore({ filePath })
  const palette = new Map(store.snapshot().palette.map(item => [item.id, item]))
  assert.equal(palette.get('urgent').nameKey, 'defaultUrgent', 'untouched Chinese default is recognized')
  assert.equal(palette.get('important').nameKey, undefined, 'renamed built-in stays custom')
  assert.equal(palette.get('important').name, 'Work')
  assert.equal(palette.get('done').nameKey, undefined, 'a non-legacy spelling is not guessed to be a default')
  assert.equal(palette.get('done').name, 'Done · Confirmed')
  assert.equal(palette.get('cat_custom').nameKey, undefined)
  assert.equal(palette.get('cat_custom').name, '紧急 · P0')

  const updated = store.saveCategory({ id: 'urgent', color: '#111111' }, 'user')
  assert.equal(updated.category.nameKey, 'defaultUrgent', 'changing only the color keeps the semantic key')
  const pinned = JSON.parse(fs.readFileSync(filePath, 'utf8')).palette.find(item => item.id === 'urgent')
  assert.equal(pinned.nameKey, 'defaultUrgent')
  const reloaded = new Map(createNoteStore({ filePath }).snapshot().palette.map(item => [item.id, item]))
  assert.equal(reloaded.get('urgent').nameKey, 'defaultUrgent')
  assert.equal(reloaded.get('important').nameKey, undefined)
}))

test('renaming a built-in category clears its name key and keeps the literal name', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const renamed = store.saveCategory({ id: 'urgent', name: '  Fire  ' }, 'user')
  assert.equal(renamed.category.name, 'Fire')
  assert.equal(Object.hasOwn(renamed.category, 'nameKey'), false)
  const persisted = JSON.parse(fs.readFileSync(filePath, 'utf8')).palette.find(item => item.id === 'urgent')
  assert.equal(Object.hasOwn(persisted, 'nameKey'), false)
  const reloaded = createNoteStore({ filePath }).snapshot().palette.find(item => item.id === 'urgent')
  assert.equal(reloaded.name, 'Fire')
  assert.equal(Object.hasOwn(reloaded, 'nameKey'), false)
}))

test('duplicate built-in ids that are re-keyed become custom and are never marked localizable', withStore(filePath => {
  const at = '2020-01-01T00:00:00.000Z'
  const palette = [
    { id: 'urgent', name: '紧急 · P0', color: '#ef4444', createdAt: at, updatedAt: at },
    { id: 'urgent', name: '紧急 · P0', color: '#dc2626', createdAt: at, updatedAt: at },
  ]
  fs.writeFileSync(filePath, JSON.stringify({ version: 1, revision: 0, updatedAt: at, palette, notes: [] }, null, 2))
  const snapshot = createNoteStore({ filePath }).snapshot()
  assert.equal(snapshot.palette.length, 2)
  assert.equal(snapshot.palette[0].nameKey, 'defaultUrgent')
  assert.match(snapshot.palette[1].id, /^cat_/)
  assert.equal(Object.hasOwn(snapshot.palette[1], 'nameKey'), false)
}))

test('pin false unpins, clears pinnedAt from disk and permits a fresh pin later', withStore(async filePath => {
  const store = createNoteStore({ filePath })
  const first = store.createNote({ content: 'first' }, 'user')
  await waitForNextTimestamp()
  const second = store.createNote({ content: 'second' }, 'user')
  const pinned = store.updateNote({ id: first.note.id, pin: true }, 'user')
  const originalPinnedAt = pinned.note.pinnedAt
  assert.equal(typeof originalPinnedAt, 'string')
  assert.deepEqual(noteIds(pinned.state), [first.note.id, second.note.id])
  expectCode(() => store.updateNote({ id: first.note.id, pin: 'false' }, 'user'), 'NOTHING_TO_UPDATE')

  await waitForNextTimestamp()
  const unpinned = store.updateNote({ id: first.note.id, pin: false }, 'user')
  assert.equal(Object.hasOwn(unpinned.note, 'pinnedAt'), false)
  assert.ok(unpinned.note.updatedAt > originalPinnedAt)
  const persisted = readState(filePath).notes.find(note => note.id === first.note.id)
  assert.equal(Object.hasOwn(persisted, 'pinnedAt'), false)
  const reloaded = createNoteStore({ filePath }).snapshot()
  assert.equal(Object.hasOwn(reloaded.notes.find(note => note.id === first.note.id), 'pinnedAt'), false)
  assert.deepEqual(noteIds(reloaded), [first.note.id, second.note.id])

  await waitForNextTimestamp()
  const repinned = store.updateNote({ id: first.note.id, pin: true }, 'user')
  assert.equal(typeof repinned.note.pinnedAt, 'string')
  assert.ok(repinned.note.pinnedAt > originalPinnedAt)
  assert.equal(repinned.note.pinnedAt, repinned.note.updatedAt)
}))

test('unpinning releases the pinned group while another note stays pinned', withStore(async filePath => {
  const store = createNoteStore({ filePath })
  const first = store.createNote({ content: 'first' }, 'user')
  await waitForNextTimestamp()
  const second = store.createNote({ content: 'second' }, 'user')
  await waitForNextTimestamp()
  const pinnedFirst = store.updateNote({ id: first.note.id, pin: true }, 'user')
  await waitForNextTimestamp()
  const pinnedSecond = store.updateNote({ id: second.note.id, pin: true }, 'user')
  assert.deepEqual(noteIds(pinnedSecond.state), [second.note.id, first.note.id], 'both are pinned; newest pin is first')

  const unpinnedFirst = store.updateNote({ id: first.note.id, pin: false }, 'user')
  assert.deepEqual(noteIds(unpinnedFirst.state), [second.note.id, first.note.id], 'remaining pinned note stays ahead')
  assert.equal(typeof unpinnedFirst.state.notes[0].pinnedAt, 'string')
  assert.equal(Object.hasOwn(unpinnedFirst.state.notes[1], 'pinnedAt'), false)
  const persisted = readState(filePath).notes.map(note => note.id)
  assert.deepEqual(persisted, [second.note.id, first.note.id])
}))

test('dueAt is validated, normalized, persisted, cleared and indexed', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const indexPath = path.join(path.dirname(filePath), 'index.json')
  const created = store.createNote({
    title: 'with reminder',
    content: 'due date test',
    dueAt: '2026-12-31T09:00:00+08:00',
  }, 'user')
  assert.equal(created.note.dueAt, '2026-12-31T01:00:00.000Z')
  assert.equal(readState(filePath).notes[0].dueAt, '2026-12-31T01:00:00.000Z')
  assert.equal(JSON.parse(fs.readFileSync(indexPath, 'utf8')).notes[0].dueAt, '2026-12-31T01:00:00.000Z')

  expectCode(() => store.createNote({ content: 'bad', dueAt: 'tomorrow' }, 'user'), 'INVALID_DUE_AT')
  expectCode(() => store.createNote({ content: 'bad', dueAt: '2026-02-30T09:00:00Z' }, 'user'), 'INVALID_DUE_AT')
  expectCode(() => store.updateNote({ id: created.note.id, dueAt: 'not-a-date' }, 'user'), 'INVALID_DUE_AT')
  expectCode(() => store.updateNote({ id: created.note.id, dueAt: 123 }, 'user'), 'INVALID_DUE_AT')
  const unchanged = store.snapshot()
  assert.equal(unchanged.revision, 1)
  assert.equal(unchanged.notes.length, 1)

  const moved = store.updateNote({ id: created.note.id, dueAt: '2027-01-02T03:04:05.000Z' }, 'dsh')
  assert.equal(moved.note.dueAt, '2027-01-02T03:04:05.000Z')
  assert.equal(moved.note.updatedBy, 'dsh')
  const cleared = store.updateNote({ id: created.note.id, dueAt: null }, 'user')
  assert.equal(Object.hasOwn(cleared.note, 'dueAt'), false)
  assert.equal(Object.hasOwn(readState(filePath).notes[0], 'dueAt'), false)
  assert.equal(Object.hasOwn(JSON.parse(fs.readFileSync(indexPath, 'utf8')).notes[0], 'dueAt'), false)
  const clearedAgain = store.updateNote({ id: created.note.id, dueAt: '' }, 'user')
  assert.equal(Object.hasOwn(clearedAgain.note, 'dueAt'), false)
}))

test('delete moves notes to trash and restore or purge manages them', withStore(async filePath => {
  const store = createNoteStore({ filePath })
  const created = store.createNote({
    title: 'recover me',
    content: 'still here',
    colorId: 'idea',
    dueAt: '2026-12-31T01:00:00.000Z',
  }, 'user')
  store.updateNote({ id: created.note.id, pin: true }, 'user')
  const deleted = store.deleteNote(created.note.id)
  assert.equal(deleted.id, created.note.id)
  assert.equal(deleted.state.notes.length, 0)
  assert.equal(deleted.state.trash.length, 1)
  assert.equal(deleted.state.trash[0].id, created.note.id)
  assert.equal(typeof deleted.state.trash[0].deletedAt, 'string')
  assert.equal(typeof deleted.state.trash[0].pinnedAt, 'string')
  assert.equal(deleted.state.trash[0].dueAt, '2026-12-31T01:00:00.000Z')
  assert.equal(JSON.parse(fs.readFileSync(path.join(path.dirname(filePath), 'index.json'), 'utf8')).trashCount, 1)
  expectCode(() => store.deleteNote(created.note.id), 'NOTE_NOT_FOUND')

  const restored = store.restoreNote({ id: created.note.id }, 'dsh')
  assert.equal(restored.state.trash.length, 0)
  assert.equal(restored.state.notes.length, 1)
  assert.equal(restored.note.id, created.note.id)
  assert.equal(restored.note.updatedBy, 'dsh')
  assert.equal(Object.hasOwn(restored.note, 'deletedAt'), false)
  assert.equal(typeof restored.note.pinnedAt, 'string')
  assert.equal(restored.note.dueAt, '2026-12-31T01:00:00.000Z')
  assert.equal(restored.note.title, 'recover me')
  assert.equal(restored.note.content, 'still here')
  const persisted = readState(filePath)
  assert.equal(persisted.notes.length, 1)
  assert.equal(persisted.trash.length, 0)
  assert.equal(Object.hasOwn(persisted.notes[0], 'deletedAt'), false)

  await waitForNextTimestamp()
  store.deleteNote(restored.note.id)
  const purged = store.purgeNote({ id: created.note.id })
  assert.equal(purged.id, created.note.id)
  assert.equal(purged.state.trash.length, 0)
  assert.equal(purged.state.notes.length, 0)
  expectCode(() => store.restoreNote(created.note.id), 'TRASH_NOTE_NOT_FOUND')
  expectCode(() => store.purgeNote(created.note.id), 'TRASH_NOTE_NOT_FOUND')
  const reloaded = createNoteStore({ filePath }).snapshot()
  assert.deepEqual(reloaded.notes, [])
  assert.deepEqual(reloaded.trash, [])
}))

test('emptyTrash removes every trashed note and reports the count', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const first = store.createNote({ content: 'one' }, 'user')
  const second = store.createNote({ content: 'two' }, 'user')
  store.deleteNote(first.note.id)
  store.deleteNote(second.note.id)
  assert.equal(store.snapshot().trash.length, 2)
  const emptied = store.emptyTrash()
  assert.equal(emptied.count, 2)
  assert.equal(emptied.state.trash.length, 0)
  assert.equal(readState(filePath).trash.length, 0)
  assert.equal(store.emptyTrash().count, 0)
}))

test('trash protects categories and respects active/trash limits', withStore(filePath => {
  const store = createNoteStore({ filePath })
  const category = store.saveCategory({ name: 'Trash category', color: '#ec4899' }, 'user').category
  const note = store.createNote({ content: 'uses custom category', colorId: category.id }, 'user')
  store.deleteNote(note.note.id)
  expectCode(() => store.deleteCategory(category.id), 'CATEGORY_IN_USE')
  store.purgeNote(note.note.id)
  assert.equal(store.deleteCategory(category.id).state.palette.some(item => item.id === category.id), false)

  for (let index = 0; index < LIMITS.maxTrash; index += 1) {
    const item = store.createNote({ content: `trash ${index}` }, 'user')
    store.deleteNote(item.note.id)
  }
  assert.equal(store.snapshot().trash.length, LIMITS.maxTrash)
  const extra = store.createNote({ content: 'one active note while trash is full' }, 'user')
  expectCode(() => store.deleteNote(extra.note.id), 'TRASH_LIMIT')
  assert.equal(store.snapshot().notes.length, 1, 'failed delete leaves the note active')
  assert.equal(store.snapshot().trash.length, LIMITS.maxTrash)

  const fresh = createNoteStore({ filePath })
  for (let index = 1; index < LIMITS.maxNotes; index += 1) {
    fresh.createNote({ content: `active extra ${index}` }, 'user')
  }
  assert.equal(fresh.snapshot().notes.length, LIMITS.maxNotes)
  const trashed = fresh.snapshot().trash[0]
  expectCode(() => fresh.restoreNote(trashed.id), 'NOTE_LIMIT')
  assert.equal(fresh.snapshot().notes.length, LIMITS.maxNotes)
  assert.equal(fresh.snapshot().trash.length, LIMITS.maxTrash)
}))
