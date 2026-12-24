import fs from 'node:fs'
import path from 'node:path'
import { randomBytes } from 'node:crypto'

export const LIMITS = Object.freeze({
  maxNotes: 100,
  maxContent: 6000,
  maxTitle: 120,
  maxPalette: 24,
  maxCategoryName: 40,
})

export const DEFAULT_PALETTE = Object.freeze([
  { id: 'urgent', name: '紧急 · P0', nameKey: 'defaultUrgent', color: '#ef4444' },
  { id: 'important', name: '重要 · 待处理', nameKey: 'defaultImportant', color: '#f59e0b' },
  { id: 'progress', name: '进行中 · 信息', nameKey: 'defaultProgress', color: '#3b82f6' },
  { id: 'done', name: '已完成 · 确认', nameKey: 'defaultDone', color: '#10b981' },
  { id: 'idea', name: '灵感 · 稍后', nameKey: 'defaultIdea', color: '#8b5cf6' },
  { id: 'note', name: '普通 · 备注', nameKey: 'defaultNote', color: '#64748b' },
])

const DEFAULT_BY_ID = new Map(DEFAULT_PALETTE.map(item => [item.id, item]))
const ACTORS = new Set(['user', 'dsh'])
const HAS = Object.prototype.hasOwnProperty
const INDEX_SCHEMA = 'dsh-sticky-notes-index/v1'

export class StickyNotesError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'StickyNotesError'
    this.code = code
    this.status = status
  }
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function nowIso() {
  return new Date().toISOString()
}

function asId(value) {
  if (typeof value !== 'string') return undefined
  const text = value.trim()
  if (text.length === 0 || text.length > 120) return undefined
  return text
}

function asIso(value, fallback) {
  if (typeof value === 'string') {
    const time = Date.parse(value)
    if (Number.isFinite(time)) return new Date(time).toISOString()
  }
  return fallback
}

const PINNED_AT_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,9}))?(Z|[+-]\d{2}:\d{2})$/i
const NORMALIZED_AT_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/

function asPinnedAt(value) {
  if (typeof value !== 'string') return undefined
  const match = PINNED_AT_PATTERN.exec(value)
  if (match === null || match[0] !== value) return undefined
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const second = Number(match[6])
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) return undefined
  if (hour > 23 || minute > 59 || second > 59) return undefined

  let offsetMinutes = 0
  if (match[8].toUpperCase() !== 'Z') {
    const offset = match[8]
    const offsetHours = Number(offset.slice(1, 3))
    const offsetMinutePart = Number(offset.slice(4, 6))
    if (offsetHours > 23 || offsetMinutePart > 59) return undefined
    offsetMinutes = (offset[0] === '+' ? 1 : -1) * (offsetHours * 60 + offsetMinutePart)
  }

  const millisecond = Number(((match[7] || '') + '000').slice(0, 3))
  const localTime = new Date(0)
  localTime.setUTCFullYear(year, month - 1, day)
  localTime.setUTCHours(hour, minute, second, millisecond)
  const normalized = new Date(localTime.getTime() - offsetMinutes * 60 * 1000).toISOString()
  return NORMALIZED_AT_PATTERN.test(normalized) ? normalized : undefined
}

function isPinned(note) {
  return typeof note.pinnedAt === 'string'
}

function compareNotes(a, b) {
  if (isPinned(a) !== isPinned(b)) return isPinned(a) ? -1 : 1
  const aTime = Date.parse(a.updatedAt)
  const bTime = Date.parse(b.updatedAt)
  if (Number.isFinite(aTime) && Number.isFinite(bTime) && aTime !== bTime) {
    return bTime - aTime
  }
  return 0
}

function sortNotes(notes) {
  // The explicit original index makes ties deterministic and keeps the same
  // relative order on every read and write, including on older Node runtimes.
  return notes
    .map((note, index) => ({ note, index }))
    .sort((a, b) => compareNotes(a.note, b.note) || a.index - b.index)
    .map(entry => entry.note)
}

function cleanColor(value) {
  if (typeof value !== 'string') return undefined
  let color = value.trim().toLowerCase()
  if (/^#[0-9a-f]{3}$/.test(color)) {
    color = '#' + color.slice(1).split('').map(ch => ch + ch).join('')
  }
  if (!/^#[0-9a-f]{6}$/.test(color)) return undefined
  return color
}

function cleanCategoryName(value) {
  if (typeof value !== 'string') {
    throw new StickyNotesError('CATEGORY_NAME_EMPTY', 'Category name is required.')
  }
  const name = value.replace(/\s+/g, ' ').trim()
  if (name.length === 0) {
    throw new StickyNotesError('CATEGORY_NAME_EMPTY', 'Category name is required.')
  }
  if (name.length > LIMITS.maxCategoryName) {
    throw new StickyNotesError(
      'CATEGORY_NAME_TOO_LONG',
      `Category name is too long (max ${LIMITS.maxCategoryName} characters).`,
    )
  }
  return name
}

function cleanNoteTitle(value) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') {
    throw new StickyNotesError('TITLE_TOO_LONG', `Title must be text (max ${LIMITS.maxTitle} characters).`)
  }
  const title = value.replace(/\s+/g, ' ').trim()
  if (title.length > LIMITS.maxTitle) {
    throw new StickyNotesError('TITLE_TOO_LONG', `Title is too long (max ${LIMITS.maxTitle} characters).`)
  }
  return title
}

function cleanContent(value) {
  if (typeof value !== 'string') {
    throw new StickyNotesError('EMPTY_CONTENT', 'Sticky note content cannot be empty.')
  }
  const content = value.replace(/\r\n?/g, '\n').trim()
  if (content.length === 0) {
    throw new StickyNotesError('EMPTY_CONTENT', 'Sticky note content cannot be empty.')
  }
  if (content.length > LIMITS.maxContent) {
    throw new StickyNotesError(
      'CONTENT_TOO_LONG',
      `Sticky note content is too long (max ${LIMITS.maxContent} characters).`,
    )
  }
  return content
}

function newId(prefix, taken) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const id = `${prefix}_${randomBytes(5).toString('hex')}`
    if (!taken.has(id)) return id
  }
  throw new StickyNotesError('ID_GENERATION_FAILED', 'Could not allocate an id.', 500)
}

function defaultColorId(palette) {
  const fallback = palette.find(item => item.id === 'note') ?? palette[palette.length - 1] ?? palette[0]
  return fallback.id
}

function defaultState(at = nowIso()) {
  return {
    version: 1,
    revision: 0,
    updatedAt: at,
    notes: [],
    palette: DEFAULT_PALETTE.map(item => ({
      id: item.id,
      name: item.name,
      nameKey: item.nameKey,
      color: item.color,
      createdAt: at,
      updatedAt: at,
    })),
  }
}

function normalizeState(raw, at = nowIso()) {
  if (!isObject(raw)) return defaultState(at)

  const palette = []
  const paletteIds = new Set()
  const sourcePalette = Array.isArray(raw.palette) ? raw.palette : []
  for (const entry of sourcePalette.slice(0, LIMITS.maxPalette)) {
    if (!isObject(entry)) continue
    const color = cleanColor(entry.color)
    if (color === undefined) continue
    const rawId = asId(entry.id)
    let id = rawId
    if (id === undefined || paletteIds.has(id)) id = newId('cat', paletteIds)
    // Only an entry that keeps its original built-in id can be a localizable
    // default. A custom category (or a duplicate that had to be re-keyed) is
    // always user data and is never translated.
    const builtin = rawId !== undefined && rawId === id ? DEFAULT_BY_ID.get(id) : undefined
    let name = typeof entry.name === 'string'
      ? entry.name.replace(/\s+/g, ' ').trim().slice(0, LIMITS.maxCategoryName)
      : ''
    if (name.length === 0 && builtin !== undefined) name = builtin.name
    if (name.length === 0) continue
    const createdAt = asIso(entry.createdAt, at)
    const normalized = {
      id,
      name,
      color,
      createdAt,
      updatedAt: asIso(entry.updatedAt, createdAt),
    }
    if (builtin !== undefined) {
      const hasStoredKey = Object.prototype.hasOwnProperty.call(entry, 'nameKey')
      if (entry.nameKey === builtin.nameKey) {
        normalized.nameKey = builtin.nameKey
      } else if (!hasStoredKey && name === builtin.name) {
        // Upgrade 0.3.x data: the untouched legacy default name is the only
        // non-key spelling recognised as built-in. Any other spelling is a
        // user rename and stays a literal custom name.
        normalized.nameKey = builtin.nameKey
      }
    }
    palette.push(normalized)
    paletteIds.add(id)
  }
  const paletteIsValid = palette.length > 0
  if (!paletteIsValid) {
    return defaultState(at)
  }

  const notes = []
  const noteIds = new Set()
  const sourceNotes = Array.isArray(raw.notes) ? raw.notes : []
  for (const entry of sourceNotes.slice(0, LIMITS.maxNotes)) {
    if (!isObject(entry) || typeof entry.content !== 'string') continue
    const content = entry.content.replace(/\r\n?/g, '\n').trim().slice(0, LIMITS.maxContent)
    if (content.length === 0) continue
    let id = asId(entry.id)
    if (id === undefined || noteIds.has(id)) id = newId('n', noteIds)
    const createdAt = asIso(entry.createdAt, at)
    const colorId = paletteIds.has(entry.colorId) ? entry.colorId : defaultColorId(palette)
    const pinnedAt = asPinnedAt(entry.pinnedAt)
    const note = {
      id,
      title: typeof entry.title === 'string'
        ? entry.title.replace(/\s+/g, ' ').trim().slice(0, LIMITS.maxTitle)
        : '',
      content,
      colorId,
      createdAt,
      updatedAt: asIso(entry.updatedAt, createdAt),
      createdBy: ACTORS.has(entry.createdBy) ? entry.createdBy : 'user',
      updatedBy: ACTORS.has(entry.updatedBy) ? entry.updatedBy : 'user',
    }
    if (pinnedAt !== undefined) note.pinnedAt = pinnedAt
    notes.push(note)
    noteIds.add(id)
  }

  return {
    version: 1,
    revision: Number.isSafeInteger(raw.revision) && raw.revision >= 0 ? raw.revision : 0,
    updatedAt: asIso(raw.updatedAt, at),
    notes: sortNotes(notes),
    palette,
  }
}

function writeJsonFile(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  const text = JSON.stringify(value, null, 2) + '\n'
  const temporary = `${filePath}.${process.pid}.tmp`
  fs.writeFileSync(temporary, text, 'utf8')
  try {
    fs.renameSync(temporary, filePath)
  } catch {
    try {
      fs.unlinkSync(temporary)
    } catch {
      // Ignore a leftover temporary file; the direct write below is authoritative.
    }
    fs.writeFileSync(filePath, text, 'utf8')
  }
}

function indexExcerpt(content) {
  const compact = String(content || '').replace(/\s+/g, ' ').trim()
  return compact.length > 180 ? `${compact.slice(0, 177)}...` : compact
}

function buildNoteIndex(snapshot, stateFile) {
  const categories = new Map(snapshot.palette.map(item => [item.id, item]))
  return {
    schema: INDEX_SCHEMA,
    plugin: '@wyiad/dsh-sticky-notes-always-right',
    description: 'Self-describing lookup index for DSH sticky notes. Find the shared note id under notes, then read stateFile (JSON) and locate the note with the same id for its full content, category and history.',
    stateFile: path.resolve(stateFile),
    stateSchemaVersion: snapshot.version,
    revision: snapshot.revision,
    updatedAt: snapshot.updatedAt,
    notes: snapshot.notes.map(note => {
      const category = categories.get(note.colorId)
      const row = {
        id: note.id,
        title: note.title,
        colorId: note.colorId,
        categoryName: category?.name || note.colorId,
        color: category?.color || '#64748b',
        excerpt: indexExcerpt(note.content),
        createdAt: note.createdAt,
        updatedAt: note.updatedAt,
        createdBy: note.createdBy,
        updatedBy: note.updatedBy,
      }
      if (category?.nameKey) row.nameKey = category.nameKey
      return row
    }),
  }
}

function writeIndexFile(indexFilePath, stateFile, snapshot) {
  try {
    writeJsonFile(indexFilePath, buildNoteIndex(snapshot, stateFile))
  } catch {
    // The index is a discovery aid. Notes stay authoritative and usable even
    // if the index cannot be refreshed; the next successful commit retries it.
  }
}

function loadState(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf8')
    return normalizeState(JSON.parse(text))
  } catch (error) {
    if (error?.code === 'ENOENT') {
      const fresh = defaultState()
      writeJsonFile(filePath, fresh)
      return fresh
    }
    // Keep an unreadable file for manual recovery instead of silently discarding it.
    try {
      if (fs.existsSync(filePath)) fs.renameSync(filePath, `${filePath}.corrupt-${Date.now()}`)
    } catch {
      // Ignore backup issues and try to create a fresh state below.
    }
    const fresh = defaultState()
    writeJsonFile(filePath, fresh)
    return fresh
  }
}

/**
 * Create the persistent sticky-notes store.
 * All mutations are synchronous, validated, revisioned and immediately written
 * to disk so the agent tool and the sidebar UI always observe the same state.
 */
export function createNoteStore({ filePath, indexFilePath }) {
  if (typeof filePath !== 'string' || filePath.trim() === '') {
    throw new TypeError('createNoteStore requires a filePath')
  }
  const resolvedIndexFile = path.resolve(
    typeof indexFilePath === 'string' && indexFilePath.trim() !== ''
      ? indexFilePath
      : path.join(path.dirname(filePath), 'index.json'),
  )
  let state = loadState(filePath)
  writeIndexFile(resolvedIndexFile, filePath, state)

  function snapshot() {
    return clone(state)
  }

  function commit(mutate) {
    const draft = clone(state)
    const result = mutate(draft)
    draft.notes = sortNotes(draft.notes)
    draft.version = 1
    draft.revision = state.revision + 1
    draft.updatedAt = nowIso()
    writeJsonFile(filePath, draft)
    state = draft
    writeIndexFile(resolvedIndexFile, filePath, draft)
    return { result: clone(result), state: snapshot() }
  }

  function createNote(input = {}, actor = 'user') {
    const content = cleanContent(input?.content)
    const title = cleanNoteTitle(input?.title)
    const createdBy = ACTORS.has(actor) ? actor : 'user'
    const { result, state: next } = commit(draft => {
      if (draft.notes.length >= LIMITS.maxNotes) {
        throw new StickyNotesError(
          'NOTE_LIMIT',
          `Sticky notes are full (max ${LIMITS.maxNotes}). Delete an old note first.`,
        )
      }
      const requested = input?.colorId
      const colorId = requested === undefined || requested === null || requested === ''
        ? defaultColorId(draft.palette)
        : requested
      if (typeof colorId !== 'string' || !draft.palette.some(item => item.id === colorId)) {
        throw new StickyNotesError(
          'COLOR_NOT_FOUND',
          `colorId "${String(requested)}" does not exist. Use sticky_notes list to see available category ids.`,
        )
      }
      const at = nowIso()
      const note = {
        id: newId('n', new Set(draft.notes.map(item => item.id))),
        title,
        content,
        colorId,
        createdAt: at,
        updatedAt: at,
        createdBy,
        updatedBy: createdBy,
      }
      draft.notes.unshift(note)
      return note
    })
    return { note: result, state: next }
  }

  function updateNote(input = {}, actor = 'user') {
    const id = asId(input?.id)
    if (id === undefined) {
      throw new StickyNotesError('NOTE_NOT_FOUND', 'Sticky note not found.')
    }
    const hasContent = HAS.call(input, 'content')
    const hasTitle = HAS.call(input, 'title')
    const hasColor = HAS.call(input, 'colorId')
    const pin = input?.pin === true ? true : input?.pin === false ? false : null
    if (!hasContent && !hasTitle && !hasColor && pin === null) {
      throw new StickyNotesError(
        'NOTHING_TO_UPDATE',
        'update needs at least one of content, title, colorId or pin (true or false).',
      )
    }
    const content = hasContent ? cleanContent(input.content) : undefined
    const title = hasTitle ? cleanNoteTitle(input.title) : undefined
    const updatedBy = ACTORS.has(actor) ? actor : 'user'
    const { result, state: next } = commit(draft => {
      const index = draft.notes.findIndex(item => item.id === id)
      if (index < 0) {
        throw new StickyNotesError('NOTE_NOT_FOUND', `Sticky note "${id}" does not exist.`, 404)
      }
      const note = draft.notes[index]
      if (hasContent) note.content = content
      if (hasTitle) note.title = title
      if (hasColor) {
        if (typeof input.colorId !== 'string' || !draft.palette.some(item => item.id === input.colorId)) {
          throw new StickyNotesError(
            'COLOR_NOT_FOUND',
            `colorId "${String(input.colorId)}" does not exist. Use sticky_notes list to see available category ids.`,
          )
        }
        note.colorId = input.colorId
      }
      const at = nowIso()
      note.updatedAt = at
      note.updatedBy = updatedBy
      if (pin === true && !isPinned(note)) note.pinnedAt = at
      else if (pin === false && isPinned(note)) delete note.pinnedAt
      return note
    })
    return { note: result, state: next }
  }

  function deleteNote(input = {}) {
    const id = asId(typeof input === 'string' ? input : input?.id)
    if (id === undefined) {
      throw new StickyNotesError('NOTE_NOT_FOUND', 'Sticky note not found.')
    }
    const { result, state: next } = commit(draft => {
      const index = draft.notes.findIndex(item => item.id === id)
      if (index < 0) {
        throw new StickyNotesError('NOTE_NOT_FOUND', `Sticky note "${id}" does not exist.`, 404)
      }
      draft.notes.splice(index, 1)
      return id
    })
    return { id: result, state: next }
  }

  function saveCategory(input = {}) {
    const rawId = input?.id
    const hasName = HAS.call(input, 'name') && input.name !== undefined
    const hasColor = HAS.call(input, 'color') && input.color !== undefined
    const id = asId(rawId)

    if (rawId !== undefined && rawId !== null && rawId !== '' && id === undefined) {
      throw new StickyNotesError('CATEGORY_NOT_FOUND', 'Category not found.')
    }

    if (id !== undefined) {
      if (!hasName && !hasColor) {
        throw new StickyNotesError('NOTHING_TO_UPDATE', 'save_category needs a name and/or color to update.')
      }
      const name = hasName ? cleanCategoryName(input.name) : undefined
      const color = hasColor ? cleanColor(input.color) : undefined
      if (hasColor && color === undefined) {
        throw new StickyNotesError('INVALID_COLOR', 'Color must be a hex value such as #3b82f6.')
      }
      const { result, state: next } = commit(draft => {
        const category = draft.palette.find(item => item.id === id)
        if (category === undefined) {
          throw new StickyNotesError('CATEGORY_NOT_FOUND', `Category "${id}" does not exist.`, 404)
        }
        if (hasName) {
          category.name = name
          delete category.nameKey
        }
        if (hasColor) category.color = color
        category.updatedAt = nowIso()
        return category
      })
      return { category: result, state: next }
    }

    if (!hasName) throw new StickyNotesError('CATEGORY_NAME_EMPTY', 'Category name is required.')
    const name = cleanCategoryName(input.name)
    if (!hasColor) {
      throw new StickyNotesError('INVALID_COLOR', 'Color is required for a new category.')
    }
    const color = cleanColor(input.color)
    if (color === undefined) {
      throw new StickyNotesError('INVALID_COLOR', 'Color must be a hex value such as #3b82f6.')
    }
    const { result, state: next } = commit(draft => {
      if (draft.palette.length >= LIMITS.maxPalette) {
        throw new StickyNotesError(
          'CATEGORY_LIMIT',
          `Category limit reached (max ${LIMITS.maxPalette}).`,
        )
      }
      const taken = new Set(draft.palette.map(item => item.id))
      const at = nowIso()
      const category = {
        id: newId('cat', taken),
        name,
        color,
        createdAt: at,
        updatedAt: at,
      }
      draft.palette.push(category)
      return category
    })
    return { category: result, state: next }
  }

  function deleteCategory(input = {}) {
    const id = asId(typeof input === 'string' ? input : input?.id)
    if (id === undefined) {
      throw new StickyNotesError('CATEGORY_NOT_FOUND', 'Category not found.')
    }
    const { result, state: next } = commit(draft => {
      const index = draft.palette.findIndex(item => item.id === id)
      if (index < 0) {
        throw new StickyNotesError('CATEGORY_NOT_FOUND', `Category "${id}" does not exist.`, 404)
      }
      if (draft.palette.length <= 1) {
        throw new StickyNotesError('CATEGORY_MIN', 'At least one category must remain.')
      }
      if (draft.notes.some(note => note.colorId === id)) {
        throw new StickyNotesError(
          'CATEGORY_IN_USE',
          'This category is still used by one or more sticky notes. Reassign them first.',
        )
      }
      draft.palette.splice(index, 1)
      return id
    })
    return { id: result, state: next }
  }

  return {
    snapshot,
    createNote,
    updateNote,
    deleteNote,
    saveCategory,
    deleteCategory,
  }
}
