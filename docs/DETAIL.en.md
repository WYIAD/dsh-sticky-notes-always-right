# Implementation details

This is the English technical reference shown on the plugin details page for non-Chinese interface languages. The user-facing UI itself is localized into all eight languages shipped with DSH 0.3.0-rc.5: `de`, `en`, `es`, `fr`, `ja`, `pt`, `ru`, and `zh`.

## Structure

| File | Role |
| --- | --- |
| `index.js` | Host entry: registers the `sticky_notes` tool, model guidance, HTTP API, and the same-origin access fence |
| `lib/store.js` | Pure data layer: default categories and semantic keys, validation, CRUD, category management, ordering, atomic writes, corruption backup, and the lookup index |
| `client.js` | Browser entry: registers the right-sidebar tab and session-panel section, all eight UI dictionaries, editors, paging, category management, and cross-chat draft delivery |
| `cordis.patch.yml` | Bundle registration for `@wyiad/dsh-sticky-notes-always-right` |
| `locale/*.json` | Plugin title, description, and detail path for each supported interface language |
| `icon.svg` | Plugin icon |
| `test/store.test.js` | Node test suite for the data layer and category migration |

## Two display surfaces

The client injects `slots`, `locale`, `sidebarRight`, `sidebarRightTabs`, `sessions`, `workspaces`, and `uiWorkspace`.

1. `sidebarRightTabs.register(...)` adds the **Sticky notes** tab alongside other extensions in the right sidebar; its content is mounted into `sidebar.right.pane.tab`.
2. `conversation.session.panel.section` registers a localizable section with `id: "sticky-notes"` and `order: 20`. DSH renders it inside the session panel, after the environment section. The section order can be changed by dragging; the panel toggle button itself is fixed by DSH as the first title-bar tool button, so this plugin does not add or move it.
3. Both surfaces read and write the same Host store through `/sticky-notes/api`. Their independent paging state is local UI state only.

## Interface languages

- `ctx.locale.register(NS, { zh, en, ja, es, fr, de, ru, pt })` registers the complete dictionaries. `zh` and `en` are always registered; all eight locales contain the same key set.
- Language changes apply without reloading the page. Labels, buttons, placeholders, validation messages, and default category names follow the active DSH locale immediately.
- Dates use each locale's `dateLocale` for locale-aware formatting. Relative times use `Intl.RelativeTimeFormat`. Note counts use `Intl.PluralRules` so Russian and other languages get grammatical forms instead of hard-coded `one size fits all` suffixes.
- The model-facing tool description and guidance remain in English; they do not depend on the browser UI language.

## Built-in categories and localization

Built-in categories use stable ids and a semantic `nameKey`; display names are resolved at render time:

| id | Default `nameKey` |
| --- | --- |
| `urgent` | `defaultUrgent` |
| `important` | `defaultImportant` |
| `progress` | `defaultProgress` |
| `done` | `defaultDone` |
| `idea` | `defaultIdea` |
| `note` | `defaultNote` |

Palette entries keep a literal `name` as a fallback for older readers, the Host tool output, and `index.json`. When `nameKey` is present, the UI resolves `categoryLabel(category, t)` through the active dictionary; the stored fallback string is not shown to the user. This lets the same board switch between 中文、English、日本語 and the other supported languages without rewriting notes.

### Migration and custom names

- Existing 0.3.x boards have no `nameKey`. On load, a built-in id whose stored name is exactly the untouched legacy Chinese default is recognized as built-in and receives its key. Existing notes reference `colorId`, so no note needs to change.
- If a built-in category was renamed, or if the category is custom (`cat_*`), the literal name is preserved in every language. User-authored names are never machine-translated.
- Renaming a built-in category saves the literal text and removes `nameKey`, so it becomes a custom name. Changing only the color keeps the key and the localized default name.
- Draft headers, tags, pickers, and accessibility labels all use the localized display label. The cross-chat draft footer still includes the note ID and the absolute local index path by design.
- The color chooser uses a two-column CSS grid. Each option reserves the same slot for its check icon, so selecting an option never moves or re-wraps the other options. The six built-in categories form three rows; custom categories continue in additional two-column rows. Long labels wrap to at most two lines and keep their full text as the tooltip.

## Pinning and action layout (0.4.1)

- Both the sidebar card (`NoteCard`) and the inline session-panel card (`InlineNoteCard`) render a pin toggle in their footer. An unpinned note shows an up-arrow pin and “Pin”; a pinned note shows a down-arrow pin and the localized “Unpin” label. `aria-pressed` exposes the current state. Clicking calls `update` with `pin: !note.pinnedAt`; the inline surface has its own `togglePin` using the shared `/sticky-notes/api` mutation route.
- In `updateNote`, `pin: true` records `pinnedAt` on the first pin and preserves it on repeated pins. `pin: false` deletes `pinnedAt`, updates `updatedAt`/`updatedBy`, and lets the note fall back into the unpinned group ordered by update time. Only real booleans are accepted; other types do not count as an update. The `sticky_notes` tool schema accepts both values.
- Action buttons never shrink: `.dsn-icon-btn` and `.dsi-btn` use `flex: 0 0 auto`, while `.dsn-card-actions`, `.dsi-card-actions`, and `.dsi-foot` wrap. The hint labels also use `flex: 0 0 auto`. On narrow sidebars and in languages with longer button labels, the action group wraps as intact buttons instead of overlapping, clipping, or squeezing sibling buttons. The pinned-state toggle is emphasized with accent color.

## Search, sorting, reminders, and trash (0.5.0)

- **Search**: The sidebar deck toolbar has a search input backed by `selectVisibleNotes(notes, query, sortMode, paletteById, t)`. Matching is case-insensitive across title, body, category id, localized category name, and stored fallback name. The search and sort controls ignore the deck's arrow-key paging shortcuts while focused. No matches shows a dedicated empty state and a clear-search button. The inline session-panel card stays compact with no toolbar.
- **Sorting**: The sort `<select>` offers `updated_desc` (default), `updated_asc`, `created_desc`, `created_asc`, `title_asc`, `due_asc`. The comparator always keeps pinned notes first, applies the selected order within each group, puts untitled notes last for title order and undated notes last for due order, then falls back to `updatedAt` and original index for deterministic ties. The host `list` action uses the same modes plus a `query` filter.
- **Due-date reminders (in-page visual medium scope)**: The optional `dueAt` field accepts strict ISO 8601 timestamps with timezone, normalizes to UTC, throws `INVALID_DUE_AT` for bad input, and is cleared with `null` or an empty string. `createNote` and `updateNote` accept it. `EditorView` uses a native `datetime-local` input with local/UTC conversion helpers and a clear button. `NoteCard` and `InlineNoteCard` show a localized due badge above the body, turn it red via `data-overdue` after the deadline, and refresh it with `useNow` every 30 seconds. This is not a background or OS notification and adds no footer button.
- **Trash storage**: State adds `trash: []`; each entry keeps the original note fields plus `deletedAt`, sorted newest deleted first. Limits allow 100 active notes and 100 trashed notes. `deleteNote` moves a note to trash; `restoreNote` removes `deletedAt`, refreshes `updatedAt`/`updatedBy`, keeps category/`pinnedAt`/`dueAt`, and refuses with `NOTE_LIMIT` if active notes are full; `purgeNote` permanently removes one; `emptyTrash` clears all. Deletion is refused with `TRASH_LIMIT` when trash is full. Category deletion checks both active and trashed notes (`CATEGORY_IN_USE`).
- **Trash UI**: The sidebar header adds a Trash button with a deleted-count badge. Note delete confirmations now say “Move to Trash?”. `TrashView` lists category, title, content, optional due badge, and deletion time; it offers Restore, a two-step Delete permanently, and a two-step Empty trash. `CategoriesView` includes trashed notes in its counts. The inline editor also supports due dates, and deletes from either surface enter the same trash.
- **Persistence/index**: Old states without `trash`/`dueAt` load with an empty trash and no reminders. `index.json` rows may include `dueAt`, and the top level adds `trashCount`. Older 0.4.x versions ignore and may drop these fields on write, so back up before downgrading.

## Cross-chat draft delivery

`ShareDialog` subscribes to `ctx.sessions.list` and `ctx.workspaces.list`. Targets are limited to non-archived, non-empty normal chats in the current workspace; the current chat, subagent chats, side chats, and chats in other workspaces are excluded. After selection it obtains a conversation binding with `ctx.sessions.retain(...)`, calls `conversation.input.requestDraftInitialization(..., { whenDraftExists: 'append' })`, navigates with `ctx.uiWorkspace.openSession(id)`, and releases the reference in `finally`.

The draft is never sent automatically. Its header and footer use the active UI language; the footer appends the note ID and the local `index.json` path so another chat can look up the source with an ordinary file read. If automatic navigation fails, the UI reports that the draft was placed but navigation failed.

## Storage and index

- The authoritative file is `notes.json` under the active profile's `sticky-notes-data` directory (or the path from `DSH_STICKY_NOTES_FILE`). Defaults: `DSH_PROFILE_DIR` first, then `~/.dsh/profiles/<DSH_PROFILE or desktop>`.
- State shape: `{ version: 1, revision, updatedAt, notes, trash, palette }`. Active notes may include `pinnedAt` and `dueAt`; trash entries add `deletedAt`; palette entries may include `nameKey` for localizable built-ins. Writes are serialized to a temporary file in the same directory and then renamed; corrupt JSON is moved aside as a timestamped backup before a fresh store is created.
- Limits: 100 active notes, 100 trashed notes, 120-character titles, 6000-character bodies, 24 categories, at least one category. A category used by active or trashed notes cannot be deleted.
- Ordering: pinned notes first, then by `updatedAt` descending; ties preserve insertion/loading order deterministically. `pinnedAt` is persisted on the first pin only; `pin: false` clears it, and a later `pin: true` records a fresh timestamp. Trash is ordered by `deletedAt` descending.
- `index.json` is derived and rewritten after startup and each commit. It has `schema: "dsh-sticky-notes-index/v1"`, `plugin`, `stateFile`, revision/timestamps, `trashCount`, and active-note summaries with optional `nameKey`/`dueAt`; `notes.json` remains authoritative. An index write failure does not fail a note operation.

## Host tool and HTTP API

- `ctx.tools.register(...)` exposes `sticky_notes` with `list`, `get`, `add`, `update`, `delete`, `list_trash`, `restore`, `purge`, `empty_trash`, `save_category`, and `delete_category`. `list` accepts `query` and `sort`; `add`/`update` accept `dueAt`; `update` accepts boolean `pin`; `delete` moves to trash. UI writes use actor `user`; tool writes use actor `dsh`.
- HTTP routes live under `/sticky-notes/api` (`snapshot`, `mutate`), accept POST only, cap request bodies at 64 KiB, and return `Cache-Control: no-store`.
- The route is registered with `auth: "anonymous"` but every request must pass DSH's `connection.admit(req)` fence before dispatch. If the fence is not ready, requests receive 503; rejected requests receive 403. A manual probe with no credentials and a cross-origin POST both returned 403 on DSH 0.3.0-rc.5.

## Verification

- `npm run check`: syntax checks for `index.js`, `client.js`, and `lib/store.js`.
- `npm test`: data-layer, migration, trash/reminder, eight-language and client wiring tests.
- Release checks and historical manual verification notes are recorded in [TESTING.md](TESTING.md).
