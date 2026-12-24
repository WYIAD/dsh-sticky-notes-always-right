// Sidebar sticky notes: host API, persistent store, and the DSH sticky_notes tool.
import os from 'node:os'
import path from 'node:path'
import { LIMITS, StickyNotesError, createNoteStore } from './lib/store.js'

export const name = '@wyiad/dsh-sticky-notes-always-right'
export const inject = ['webServer', 'tools', 'systemPrompt', 'connection']

const API_PREFIX = '/sticky-notes/api'
const MAX_BODY_BYTES = 64 * 1024

const GUIDANCE = [
  'The user has a right-sidebar sticky-note board (`sticky_notes`).',
  'When they ask you to leave, add, change, remove, or read a sticky note — or when a short reminder, decision, or follow-up would genuinely help them keep track — use the `sticky_notes` tool.',
  'Call `list` first when you need category ids or existing note ids. Pick a meaningful `colorId` from the returned palette; create a category with `save_category` when the existing meanings do not fit.',
  'Sticky notes are visible to the user in the notes tab of the right sidebar and persist locally. Keep them concise, and never say a note was written unless the tool succeeded.',
].join(' ')

const TOOL_ACTIONS = [
  'list',
  'get',
  'add',
  'update',
  'delete',
  'save_category',
  'delete_category',
]

function resolveDataFile() {
  const override = process.env.DSH_STICKY_NOTES_FILE
  if (typeof override === 'string' && override.trim() !== '') {
    return path.resolve(override.trim())
  }
  const profileDir = process.env.DSH_PROFILE_DIR
  if (typeof profileDir === 'string' && profileDir.trim() !== '') {
    return path.join(profileDir, 'sticky-notes-data', 'notes.json')
  }
  const profile = process.env.DSH_PROFILE || 'desktop'
  return path.join(os.homedir(), '.dsh', 'profiles', profile, 'sticky-notes-data', 'notes.json')
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function sendJson(res, status, payload, extraHeaders = {}) {
  if (res.headersSent) return
  const body = Buffer.from(JSON.stringify(payload), 'utf8')
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  })
  res.end(body)
}

function sendError(res, status, code, message, extraHeaders) {
  sendJson(res, status, { ok: false, error: { code, message } }, extraHeaders)
}

function readJsonBody(req, limit = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    let size = 0
    let tooLarge = false
    const chunks = []
    req.on('data', chunk => {
      size += chunk.length
      if (size > limit) {
        tooLarge = true
        chunks.length = 0
        return
      }
      if (!tooLarge) chunks.push(chunk)
    })
    req.on('end', () => {
      if (tooLarge) {
        reject(new StickyNotesError('BODY_TOO_LARGE', 'Request body is too large.', 413))
        return
      }
      if (chunks.length === 0) {
        resolve({})
        return
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        resolve(isObject(parsed) ? parsed : {})
      } catch {
        reject(new StickyNotesError('INVALID_JSON', 'Request body must be valid JSON.', 400))
      }
    })
    req.on('error', () => {
      reject(new StickyNotesError('BAD_REQUEST', 'Request stream failed.', 400))
    })
  })
}

function mutateFromUi(store, action, payload) {
  const input = isObject(payload) ? payload : {}
  switch (action) {
    case 'add':
      return store.createNote(input, 'user').state
    case 'update':
      return store.updateNote(input, 'user').state
    case 'delete':
      return store.deleteNote(input).state
    case 'saveCategory':
      return store.saveCategory(input).state
    case 'deleteCategory':
      return store.deleteCategory(input).state
    default:
      throw new StickyNotesError('BAD_REQUEST', 'Unknown sticky-notes action.')
  }
}

function noteWithCategory(note, palette) {
  const category = palette.find(item => item.id === note.colorId)
  return {
    ...note,
    colorName: category?.name ?? '',
    color: category?.color ?? '#64748b',
  }
}

function shortPreview(text, max = 240) {
  const compact = text.replace(/\s+/g, ' ').trim()
  return {
    preview: compact.length > max ? compact.slice(0, max - 1) + '…' : compact,
    truncated: compact.length > max,
  }
}

function cleanNoteId(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new StickyNotesError('BAD_REQUEST', 'This action needs a note id.')
  }
  return value.trim()
}

function toolList(store, args) {
  const snap = store.snapshot()
  const allNotes = snap.notes
  let notes = allNotes
  if (args.colorId !== undefined) {
    if (typeof args.colorId !== 'string' || !snap.palette.some(item => item.id === args.colorId)) {
      throw new StickyNotesError(
        'COLOR_NOT_FOUND',
        `colorId "${String(args.colorId)}" does not exist. Call sticky_notes list to see available category ids.`,
      )
    }
    notes = notes.filter(note => note.colorId === args.colorId)
  }
  const rawLimit = Number.isInteger(args.limit) ? args.limit : 20
  const limit = Math.min(50, Math.max(1, rawLimit))
  const shown = notes.slice(0, limit).map(note => {
    const decorated = noteWithCategory(note, snap.palette)
    const preview = shortPreview(note.content)
    return {
      id: decorated.id,
      title: decorated.title,
      colorId: decorated.colorId,
      colorName: decorated.colorName,
      color: decorated.color,
      createdBy: decorated.createdBy,
      updatedBy: decorated.updatedBy,
      createdAt: decorated.createdAt,
      updatedAt: decorated.updatedAt,
      ...preview,
    }
  })
  return {
    action: 'list',
    revision: snap.revision,
    total: allNotes.length,
    matched: notes.length,
    notes: shown,
    palette: snap.palette,
    limits: LIMITS,
  }
}

function toolGet(store, args) {
  const id = cleanNoteId(args.id)
  const snap = store.snapshot()
  const note = snap.notes.find(item => item.id === id)
  if (note === undefined) {
    throw new StickyNotesError('NOTE_NOT_FOUND', `Sticky note "${id}" does not exist.`, 404)
  }
  return {
    action: 'get',
    revision: snap.revision,
    note: noteWithCategory(note, snap.palette),
    palette: snap.palette,
  }
}

function toolAdd(store, args) {
  const result = store.createNote({
    title: args.title,
    content: args.content,
    colorId: args.colorId,
  }, 'dsh')
  return {
    action: 'add',
    revision: result.state.revision,
    note: noteWithCategory(result.note, result.state.palette),
    total: result.state.notes.length,
    palette: result.state.palette,
  }
}

function toolUpdate(store, args) {
  const id = cleanNoteId(args.id)
  const input = { id }
  if (Object.prototype.hasOwnProperty.call(args, 'title')) input.title = args.title
  if (Object.prototype.hasOwnProperty.call(args, 'content')) input.content = args.content
  if (Object.prototype.hasOwnProperty.call(args, 'colorId')) input.colorId = args.colorId
  if (typeof args.pin === 'boolean') input.pin = args.pin
  const result = store.updateNote(input, 'dsh')
  return {
    action: 'update',
    revision: result.state.revision,
    note: noteWithCategory(result.note, result.state.palette),
    total: result.state.notes.length,
    palette: result.state.palette,
  }
}

function toolDelete(store, args) {
  const id = cleanNoteId(args.id)
  const result = store.deleteNote({ id })
  return {
    action: 'delete',
    revision: result.state.revision,
    id,
    total: result.state.notes.length,
    palette: result.state.palette,
  }
}

function toolSaveCategory(store, args) {
  const input = {}
  if (args.id !== undefined) input.id = args.id
  if (Object.prototype.hasOwnProperty.call(args, 'name')) input.name = args.name
  if (Object.prototype.hasOwnProperty.call(args, 'color')) input.color = args.color
  const result = store.saveCategory(input)
  return {
    action: 'save_category',
    revision: result.state.revision,
    category: result.category,
    palette: result.state.palette,
    total: result.state.notes.length,
  }
}

function toolDeleteCategory(store, args) {
  const id = cleanNoteId(args.id)
  const result = store.deleteCategory({ id })
  return {
    action: 'delete_category',
    revision: result.state.revision,
    id,
    palette: result.state.palette,
    total: result.state.notes.length,
  }
}

function executeTool(store, args) {
  const action = args?.action
  switch (action) {
    case 'list':
      return toolList(store, args)
    case 'get':
      return toolGet(store, args)
    case 'add':
      return toolAdd(store, args)
    case 'update':
      return toolUpdate(store, args)
    case 'delete':
      return toolDelete(store, args)
    case 'save_category':
      return toolSaveCategory(store, args)
    case 'delete_category':
      return toolDeleteCategory(store, args)
    default:
      throw new StickyNotesError(
        'BAD_REQUEST',
        `Unknown action "${String(action)}". Use one of: ${TOOL_ACTIONS.join(', ')}.`,
      )
  }
}

function categoryList(palette) {
  if (!Array.isArray(palette) || palette.length === 0) return '(none)'
  return palette.map(item => `${item.id}="${item.name}" ${item.color}`).join('; ')
}

function renderToolResult(args, value) {
  if (!isObject(value)) return [{ type: 'text', text: 'Sticky-notes tool completed.' }]
  switch (value.action) {
    case 'list': {
      const lines = [
        `Sticky notes: ${value.total} total, ${value.matched} matched, showing ${value.notes.length} (revision ${value.revision}).`,
        `Categories (use id as colorId): ${categoryList(value.palette)}`,
      ]
      if (value.notes.length === 0) {
        lines.push('(No sticky notes matched.)')
      }
      for (const note of value.notes) {
        lines.push(
          `- [${note.id}] "${note.title || '(untitled)'}" · ${note.colorName} (${note.colorId}, ${note.color}) · by ${note.updatedBy} · updated ${note.updatedAt}`,
        )
        if (note.preview) lines.push(`  ${note.preview}`)
      }
      return [{ type: 'text', text: lines.join('\n') }]
    }
    case 'get': {
      const note = value.note
      return [{
        type: 'text',
        text: [
          `Sticky note [${note.id}] (revision ${value.revision})`,
          `Title: ${note.title || '(untitled)'}`,
          `Category: ${note.colorName} (colorId ${note.colorId}, ${note.color})`,
          `Created by ${note.createdBy} at ${note.createdAt}; last updated by ${note.updatedBy} at ${note.updatedAt}`,
          '--- content ---',
          note.content,
          '--- end content ---',
        ].join('\n'),
      }]
    }
    case 'add':
      return [{
        type: 'text',
        text: `Added sticky note [${value.note.id}] "${value.note.title || '(untitled)'}" in category ${value.note.colorName}. The right-sidebar notes view updates automatically. Revision ${value.revision}.`,
      }]
    case 'update':
      return [{
        type: 'text',
        text: `Updated sticky note [${value.note.id}] "${value.note.title || '(untitled)'}" in category ${value.note.colorName}. Revision ${value.revision}.`,
      }]
    case 'delete':
      return [{
        type: 'text',
        text: `Deleted sticky note [${value.id}]. ${value.total} note(s) remain. Revision ${value.revision}.`,
      }]
    case 'save_category':
      return [{
        type: 'text',
        text: `Saved category "${value.category.name}" (id ${value.category.id}, color ${value.category.color}). Palette: ${categoryList(value.palette)}. Revision ${value.revision}.`,
      }]
    case 'delete_category':
      return [{
        type: 'text',
        text: `Deleted category [${value.id}]. Palette: ${categoryList(value.palette)}. Revision ${value.revision}.`,
      }]
    default:
      return [{ type: 'text', text: 'Sticky-notes tool completed.' }]
  }
}

function createStickyNotesTool(store) {
  return {
    name: 'sticky_notes',
    description: [
      'Read and write the user\'s right-sidebar sticky notes. Use this when the user asks you to add, change, delete, or read a sticky note, asks you to leave them a note/reminder, or when a short reminder or decision should stay visible beside the conversation.',
      'Notes support multi-line text and are displayed immediately as a colored stack in the notes tab of the right sidebar — tell the user it is on the board after the tool succeeds.',
      'Actions: list (categories + note previews; optional colorId filter and limit), get (full content by id), add (content required; optional title and colorId; defaults to the standard note category), update (id plus any of title, content, colorId, pin: true to pin or pin: false to unpin), delete (id), save_category (without id creates using name + color; with id updates name and/or color), delete_category (id; only when unused). Pinned notes stay ahead of unpinned notes; each group is ordered by updatedAt newest first. The first pin records pinnedAt and later pins keep it; unpinning clears pinnedAt.',
      'Use colorId from the palette returned by list; create a color category with save_category if none fits the intended priority/meaning. Use list first to avoid duplicates and to get valid ids. Prefer concise note content.',
    ].join(' '),
    parameters: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: TOOL_ACTIONS,
          description: 'Operation to perform on the sticky-note board.',
        },
        id: {
          type: 'string',
          description: 'Note id (get/update/delete) or category id (save_category update/delete_category).',
        },
        title: {
          type: 'string',
          description: 'Optional short title for a note (max 120 characters). Empty string clears it on update.',
        },
        content: {
          type: 'string',
          description: 'Sticky note text, multi-line allowed (max 6000 characters). Required for add; provide it to replace the full content on update.',
        },
        colorId: {
          type: 'string',
          description: 'Category id from the palette returned by list, e.g. urgent, important, progress, done, idea, note or a custom id.',
        },
        name: {
          type: 'string',
          description: 'Category name/label when saving a category. Describes what its color means, e.g. Urgent · P0.',
        },
        color: {
          type: 'string',
          description: 'Hex color for a category, e.g. #3b82f6. Required when creating a category; optional when updating one.',
        },
        pin: {
          type: 'boolean',
          description: 'Set true on update to pin the note (the first pin stores pinnedAt; pinning an already-pinned note keeps its original pinnedAt), or false to unpin and clear pinnedAt.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          description: 'For list: maximum notes to return (default 20).',
        },
      },
      required: ['action'],
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render(args, value) {
        return renderToolResult(args, value)
      },
    },
    execute(args) {
      return executeTool(store, args)
    },
  }
}

export function apply(ctx) {
  const filePath = resolveDataFile()
  const indexFile = path.resolve(path.dirname(filePath), 'index.json')
  const store = createNoteStore({ filePath, indexFilePath: indexFile })
  const withReference = snapshot => ({ ...snapshot, indexFile })

  // The desktop shell forwards dsh-app://app/* to the Host. Following the same
  // credential fence as dsh-better-sidebar keeps anonymous plugin routes closed
  // to unauthenticated callers while still admitting the same-origin desktop UI.
  let fence = null
  ctx.inject(['connection.authentication'], providerCtx => {
    try {
      const connection = providerCtx.connection
      const admit = connection.admit
      if (typeof admit !== 'function') return
      fence = req => {
        try {
          const verdict = admit.call(connection, req)
          return !(verdict !== null && typeof verdict === 'object' && 'rejection' in verdict)
        } catch {
          return false
        }
      }
    } catch {
      // Leave the fence unset; requests then receive 503 instead of open access.
    }
  })

  ctx.effect(() => ctx.tools.register(createStickyNotesTool(store)), 'dsh-sticky-notes: sticky_notes tool')
  ctx.effect(
    () => ctx.systemPrompt.section({
      name: 'dsh-sticky-notes:guidance',
      order: 91,
      text: GUIDANCE,
    }),
    'dsh-sticky-notes: guidance',
  )

  ctx.effect(() => ctx.webServer.register({
    path: API_PREFIX,
    kind: 'prefix',
    auth: 'anonymous',
    async handler(req, res) {
      if (fence === null) {
        sendError(res, 503, 'AUTH_UNAVAILABLE', 'Sticky-notes authentication is not ready. Retry shortly.')
        return
      }
      if (!fence(req)) {
        sendError(res, 403, 'FORBIDDEN', 'This request is not admitted.')
        return
      }
      if (req.method !== 'POST') {
        sendError(res, 405, 'METHOD_NOT_ALLOWED', 'Use POST for the sticky-notes API.', { Allow: 'POST' })
        return
      }

      const pathname = new URL(req.url || '/', 'http://dsh.local').pathname
      const endpoint = pathname.slice(API_PREFIX.length)
      try {
        if (endpoint === '/snapshot') {
          sendJson(res, 200, { ok: true, value: withReference(store.snapshot()) })
          return
        }
        if (endpoint === '/mutate') {
          const body = await readJsonBody(req)
          const action = body.action
          if (typeof action !== 'string') {
            throw new StickyNotesError('BAD_REQUEST', 'Mutate requests need an action string.')
          }
          const value = mutateFromUi(store, action, body.payload)
          sendJson(res, 200, { ok: true, value: withReference(value) })
          return
        }
        sendError(res, 404, 'NOT_FOUND', 'Unknown sticky-notes endpoint.')
      } catch (error) {
        if (error instanceof StickyNotesError) {
          sendError(res, error.status || 400, error.code || 'BAD_REQUEST', error.message)
          return
        }
        try {
          ctx.logger?.error?.('dsh-sticky-notes request failed', error)
        } catch {
          // Logging must never mask the JSON error response.
        }
        sendError(res, 500, 'INTERNAL', 'The sticky-notes operation failed unexpectedly.')
      }
    },
  }), 'dsh-sticky-notes: HTTP API')
}
