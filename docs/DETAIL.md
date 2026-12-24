# 实现细节

## 结构

| 文件 | 作用 |
| --- | --- |
| `index.js` | 宿主入口：注册 `sticky_notes` 工具、系统提示词引导、HTTP API 和同源认证栅栏 |
| `lib/store.js` | 纯数据层：默认分类、校验、增删改查、分类管理、排序、原子写盘、损坏备份与可回查索引 |
| `client.js` | 浏览器入口：注册右侧栏标签页和会话面板内便签区，内置八种界面语言字典，并实现编辑、翻页、分类本地化显示与跨对话草稿分发 |
| `cordis.patch.yml` | bundle patch 配置 |
| `locale/*.json` | 八种界面语言的插件标题、说明与详情文档路径 |
| `docs/DETAIL.en.md` | 非中文界面使用的英文实现说明 |
| `icon.svg` | 插件图标 |
| `test/store.test.js` | 数据层 Node 测试 |
| `test/locales.test.js` | 八语言字典键集合、占位符与元数据一致性测试 |

## 两个显示入口

客户端模块声明 `inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'sessions', 'workspaces', 'uiWorkspace']`。在 `apply(ctx)` 中：

1. `ctx.sidebarRightTabs.register({ id: '@wyiad/dsh-sticky-notes-always-right', kind: 'sticky-notes', priority: 'extension', keepMounted: true, ... })`：把插件注册为右侧栏的一种标签页。
2. `ctx.slots.inject('sidebar.right.pane.tab', ...)` 把 `StickyNotesPane` 挂到该标签页的渲染槽位上。
3. `ctx.slots.inject('conversation.session.panel.section', ...)` 另外注册 `id: 'sticky-notes'`、`order: 20`、`label` 为「便签」的会话面板分区。宿主按 `order` 排序：环境/上下文信息之后，自动电脑操作等其他分区之前。
4. 两个入口读写同一个服务端 `store` 和同一组 HTTP API；各自的界面状态独立渲染。

右侧栏是完整的原生标签页，位置与「进度树」「文件」「侧边对话」等项目并列；会话内的是原生会话面板分区，嵌在会话右上角面板中并跟随原生滚动布局，不遮挡输入框，也不是浮在整个聊天界面之上的卡片。`billion-context` 的「上下文」在主区顶部标签中；本插件没有修改它的组件，只使用会话面板公开的 `conversation.session.panel.section` 插槽。

## 界面语言与内置分类本地化（0.4.0）

- DSH 0.3.0-rc.5 官方内置的八种界面语言都已在 `client.js` 注册：`zh`、`en`、`ja`、`es`、`fr`、`de`、`ru`、`pt`（巴西葡萄牙语）。`locale/` 下也有对应的八个元数据 JSON；`zh` 的详情页指向中文实现说明，其余语言显示英文 `docs/DETAIL.en.md`。
- 八个字典都包含同样的 132 个键（0.4.1 新增 `unpin`，0.5.0 新增搜索/排序/提醒/回收站相关的 27 个键），`zh`/`en` 是基线；`test/locales.test.js` 会检查键集合、非空字符串、`{number}`/`{when}` 占位符、日期区域设置及元数据文件。
- 相对时间改用 `Intl.RelativeTimeFormat`，数量用 `Intl.PluralRules` 选择单复数形式（例如俄语 `заметка / заметки / заметок`）；`goToNote` 使用 `{number}` 模板，避免把词序不同的语言硬拼起来。
- 六个内置分类在 `DEFAULT_PALETTE` 中带稳定的 `nameKey`（`defaultUrgent` 等）。`categoryLabel(category, t)` 在渲染时按当前语言取显示名；`CategoryRow` 用当前显示名比较重命名，单纯切换语言或改颜色不会把默认名冻结成自定义名。转发草稿、卡片标签、颜色选择器、图例和无障碍标签都使用同一个本地化显示名。
- 旧 0.3.x 数据迁移在 `normalizeState` 完成：只有仍使用内置 id（`urgent` 等）且 `name` 正好等于旧版默认中文名的条目，才补上 `nameKey`；用户改过名的内置分类、自定义分类以及重复 id 被重新编号的条目都保留为字面名称，永不被翻译。`saveCategory` 改 `name` 时删除 `nameKey`，只改颜色时保留。
- 颜色选择区 `.dsn-color-choices` 改为两列等宽 CSS Grid；每个按钮都给 13px 对勾保留固定槽位（未选中时 `visibility:hidden`），因此选中不会引起换行或水平跳动。默认六类固定三行；增加自定义分类时继续按两列增加行。标签最多两行，超长时以提示文字显示完整内容。
- `notes.json` 里的 `name` 仍是内置分类的兼容兜底文本；`index.json` 的摘要会额外带可选 `nameKey`，权威数据与接口保持兼容。

## 会话内便签栈

- `StickyInlineSection` 是 `conversation.session.panel.section` 的组件，`scope: 'session'` 会传入当前 `sessionId`。它维护自己的 `activeId`（不使用额外的 `page` 索引），与右侧栏 `StickyNotesPane` 的翻页状态互不影响；翻页时把 `activeId` 改为相邻便签的 ID，快照刷新时若当前 ID 仍存在就保持选中，否则回到第一张。
- `InlineNoteCard` 显示当前便签分类标签、作者和来源、标题、正文、时间，以及「置顶／取消置顶」「上一张/下一张」、圆点、「新建」「发给对话」「编辑」「删除」「在侧栏查看」。它与右侧栏共用 `snapshot`/`mutate` API 和 `EditorView` 表单，没有另建一套存储。
- 会话内删除走 `confirmDeleteId` 二次确认：首次点击只切换到卡片底部的 `dsi-confirm` 确认区（取消／确认删除），不发送删除请求；确认后调用 `mutate('delete')`，成功后选中相邻便签并清空确认状态。取消、切换便签、新建或编辑都会撤销确认。
- 会话面板挂载或重新展开时读取快照；之后用 2 秒轮询、窗口聚焦和 `visibilitychange` 刷新。两个入口之间没有额外的自定义事件推送，因此一个入口保存后，另一个入口在下次轮询、窗口重新聚焦或页面重新可见时同步到新快照；当前入口保存后会立即用响应更新。
- 「在侧栏查看」调用 `sidebarRight.openTab(KIND)` 打开右侧栏便签页，然后通过宿主传入的 `dismissOverlay()` 关闭临时展开的会话面板（若宿主提供）；右侧栏仍由用户的原生布局控制。

## 置顶切换与操作栏布局（0.4.1）

- 侧栏 `NoteCard` 与会话面板 `InlineNoteCard` 都渲染同一个切换按钮：未置顶时显示图钉上箭头 + 「置顶」，已置顶时显示图钉下箭头 + 「取消置顶」，并用 `aria-pressed` 表示置顶状态。侧栏 `pinActive` 调用 `mutate('update', { id, pin: !active.pinnedAt })`；会话面板 `togglePin` 直接调用 `api('mutate', …)` 后 `acceptSnapshot` 并保持当前便签为 active。加载时 `busy` 会禁用按钮，避免连点。
- `updateNote` 只接受布尔 `pin`：`true` 首次置顶写入 `pinnedAt`，已置顶时保留原值；`false` 删除 `pinnedAt`，仍更新 `updatedAt`/`updatedBy`，因此取消置顶后按新的更新时间回到未置顶组的相应位置。非布尔值不会当作取消置顶；`sticky_notes` 工具的 `pin` schema 同步支持 `true/false`。
- 为避免新增按钮挤坏操作栏：`.dsn-icon-btn` 与 `.dsi-btn` 设为 `flex: 0 0 auto`，按钮文字不压缩；`.dsn-card-actions`、`.dsi-card-actions` 可换行并限制最大宽度为 100%；`.dsi-foot` 从单行不换行改为 `flex-wrap: wrap`，提示文字 `flex: 0 0 auto`；`.dsn-foot-hint` 同样不参与压缩。窄侧栏或长语言（德/俄等）下，整组按钮会换行到下一行并保持完整文字；已置顶按钮用强调色加粗表示状态。

## 搜索、排序、提醒与回收站（0.5.0）

- **搜索**：`DeckView` 顶部的 `.dsn-toolbar` 包含 `.dsn-search` 输入框；`selectVisibleNotes(notes, query, sortMode, paletteById, t)` 在客户端内存中按标题、正文、分类 ID、本地化分类名和存储分类名做不区分大小写的过滤。搜索框与排序下拉框的按键事件不会被便签堆的左右方向键翻页拦截。无匹配结果时显示独立空态和「清除搜索」按钮；会话内 `InlineNoteCard` 保持单张紧凑视图，不显示工具栏。
- **排序**：排序下拉支持 `updated_desc`（默认）、`updated_asc`、`created_desc`、`created_asc`、`title_asc`、`due_asc`。`selectVisibleNotes` 先比较是否置顶，置顶组永远在未置顶组之前，再在组内比较对应字段；`title_asc` 用当前 `dateLocale` 做数值感知排序且空标题放后，`due_asc` 将无提醒的便签放最后；相等时回退到 `updatedAt` 倒序和原始索引，保证顺序稳定。工具 `list` 使用 `sortToolNotes` 实现相同规则并支持 `query`。
- **提醒 / 到期时间**：存储字段 `dueAt` 可选，只接受带时区且日历字段有效的 ISO 8601 字符串，归一化为 UTC；`cleanDueAt` 对无效值抛出 `INVALID_DUE_AT`，`null` 或空字符串清除。`createNote` / `updateNote` 支持可选 `dueAt`，更新时即便只改 `dueAt` 也会刷新 `updatedAt`。`EditorView` 用原生 `input[type="datetime-local"]`，`toDateTimeLocal` / `fromDateTimeLocal` 负责本地时间与 UTC ISO 转换，并提供清除按钮。`dueInfo` 在右侧栏和会话面板卡片显示本地化的「到期 / 已过期」徽章（`data-overdue` 控制红色状态），`useNow` 每 30 秒刷新一次状态；徽章位于卡片正文上方，不占用底部按钮。这是页面内可视化提醒，不做后台/系统通知。
- **回收站数据**：状态新增顶层 `trash: []`，每条保留原便签字段并附加 `deletedAt`，按删除时间倒序且稳定；`LIMITS.maxTrash = 100`。`deleteNote` 将活动便签移入 `trash` 并返回 `{ id, note, state }`；`restoreNote` 移除 `deletedAt`、刷新 `updatedAt`/`updatedBy`、保留原分类/`pinnedAt`/`dueAt` 并放回活动便签；`purgeNote` 永久移除一条；`emptyTrash` 清空并返回删除数量。活动便签满 100 时恢复抛 `NOTE_LIMIT`，回收站满 100 时删除抛 `TRASH_LIMIT`；`deleteCategory` 同时检查 `notes` 与 `trash`，被任一方使用都抛 `CATEGORY_IN_USE`。
- **回收站界面**：右侧栏 `StickyNotesPane` 新增 `query`、`sortMode` 和 `view === 'trash'`。便签堆顶部按钮行新增带数量徽章的「回收站」按钮；点击删除仍先进入确认区，但文案改为「移到回收站？」。`TrashView` 显示回收站数量、分类标签、标题、正文、到期徽章和删除时间；每条有「恢复」「彻底删除」，分别需二次确认；顶部有「清空回收站」及二次确认。所有操作调用 `mutate('restore' | 'purge' | 'emptyTrash')`；分类管理页的计数包含回收站便签，避免显示可删除但服务端拒绝。编辑器与内嵌会话面板同样可设置/清除提醒；内嵌面板的删除也进入同一回收站。
- **持久化与索引**：旧数据没有 `trash` / `dueAt` 时按空回收站、无提醒加载；新增/恢复/删除均落盘并重建索引。`index.json` 的活动便签行可带 `dueAt`，顶层新增 `trashCount`。旧版 0.4.x 不认识这两个字段，回退旧版前应备份，以免旧版写盘时丢失回收站/提醒信息。
- **新增错误码**：`TRASH_LIMIT`、`TRASH_NOTE_NOT_FOUND`、`INVALID_DUE_AT`；客户端 `ERROR_KEYS` 已映射到对应本地化文案。

## 跨对话草稿分发

`ShareDialog` 由右侧栏或会话内卡片里的「发给对话」打开。它从 `ctx.sessions.list.getSnapshot()` 订阅会话标题和更新时间，同时从 `ctx.workspaces.list.getSnapshot()` 订阅当前工作区归属与归档状态。只有满足以下条件的会话才会成为目标：

- 属于 `currentSessionId` 所在的当前工作区（工作区快照必须为 `ready`）；
- 不在 `archivedSessionIds` 中；
- 不是当前会话、空白会话，也不是 `origin === 'subagent'` 或 `origin === 'side'` 的会话。

先按工作区快照里的会话集合过滤，再按 `updatedAt` 倒序排列并支持本地标题搜索。`DSH` 的 `uiWorkspace.openSession(id)` 不会切换到目标会话所属的工作区，直接把其他工作区的会话交给它会令工作区 UI 找不到归属并回退成新对话创建页，因此这类会话必须从目标列表里排除。若目标在弹窗打开后被归档或移动，提交前会重新检查 `workspaces` 快照并提示重新选择。

选定目标后的调用顺序：

```js
const reference = ctx.sessions.retain(row.id, {
  source: 'dsh-sticky-notes', connection: false, facets: { conversation: true },
})
const binding = await reference.ready
const conversation = ctx.sessions.scope(row.id).get('conversation')
const result = conversation.input.requestDraftInitialization(binding, {
  prompt, whenDraftExists: 'append',
})
ctx.uiWorkspace.openSession(row.id)
reference.release()
```

- `prompt` 由 `promptForNote(note, category, t, indexFile)` 生成：`[便签 · 分类名]`，随后是可选标题和正文，保留多行；正文之后追加一小段来源 footer：`---`、`DSH 便签来源 · ID: <id>`、`索引: <indexFile>`（英文界面使用对应英文标签）。它只是 `requestDraftInitialization` 的草稿内容，不会调用发送，也不在便签卡片上新增标签。`whenDraftExists: 'append'` 会在目标已有草稿时追加，`applied` 才视为成功；`blocked` 或 `preserved` 映射为「暂时无法写入草稿」的本地化错误，不抛到宿主。
- `openSession` 仅负责跳转；不再吞掉导航异常。若自动跳转失败，会显示「草稿已放进目标对话，但自动跳转失败，请从侧边栏手动打开该对话」的提示，而不是假装发送成功。`reference.release()` 放在 `finally` 中释放临时保留，跳转后的会话由工作区的导航拥有。
- 弹窗是一个原生 React 浮层（`role="dialog"`、`aria-modal`、焦点捕获、Escape 关闭、点击遮罩取消、写入时锁定控件）；`onSent` 会关闭弹窗并显示「已发到…尚未发送」的提示；在会话面板入口发送时会同时关闭临时面板并已跳到目标对话。
- 该能力依赖 DSH 公开的 session retention、workspace list 与 conversation input 接口；在 0.3.0-rc.4 与 0.3.0-rc.5 桌面端上实测可以把内容写入目标对话的输入框并正确跳到目标，草稿未发送。

### 来源回查：无 skill 的通用索引

0.3.0 起，`index.js` 在 data 目录推导出同目录的 `index.json`，传入 `createNoteStore({ filePath, indexFilePath })`，并在 `/snapshot`、`/mutate` 的返回快照里补上 `indexFile`，使客户端在读取、新建和修改后都能拿到同一路径。客户端不要求宿主新增接口，也不注入 skill。

`index.json` 的结构为 `schema: "dsh-sticky-notes-index/v1"`、`plugin`、`description`、`stateFile`（绝对路径）、`stateSchemaVersion`、`revision`、`updatedAt`、`trashCount` 和 `notes` 数组。每个摘要条目包含 `id`、`title`、`colorId`、`categoryName`、`color`、`excerpt`、`createdAt`、`updatedAt`、`createdBy`、`updatedBy`，可选 `nameKey` 与 `dueAt`。`description` 直接告诉读取者：按来源 ID 在 `notes` 中找到摘要，再读取 `stateFile` 指向的 `notes.json`，用同一 `id` 定位完整正文。索引摘要最多 180 字，仅用于快速辨认；完整正文、自定义分类名称、回收站内容等以权威状态文件为准。

索引跟随 store 初始化及每次成功 commit 重建，整个文件用临时文件替换写入。索引是派生缓存，写失败会被静默忽略，不改变写便签的结果；索引丢失时，下次启动或写入会从 `notes.json` 再生成。没有这个索引时，普通文件读取也仍能直接读 `notes.json`，索引提供的是稳定、轻量的入口和来源元数据。

## 数据模型与存储

`lib/store.js` 暴露 `LIMITS`、`DEFAULT_PALETTE`、`StickyNotesError`、`createNoteStore({ filePath, indexFilePath })`。省略 `indexFilePath` 时默认写到 `path.join(path.dirname(filePath), 'index.json')`。store 返回 `snapshot()`、`createNote(input, actor)`、`updateNote(input, actor)`、`deleteNote(input)`、`restoreNote(input, actor)`、`purgeNote(input)`、`emptyTrash()`、`saveCategory(input)`、`deleteCategory(input)`。

- 数据结构：`{ version: 1, revision, updatedAt, notes, trash, palette }`。活动便签含 `id`、`title`、`content`、`colorId`、`createdBy`、`updatedBy`、`createdAt`、`updatedAt`，置顶时还有可选 `pinnedAt`，有提醒时带可选 `dueAt`；回收站便签保留这些字段并带 `deletedAt`；分类含 `id`、`name`、`color`、`createdAt`、`updatedAt`。`version` 仍为 1，新增字段为附加结构；分类管理、搜索和排序在前端处理。
- 新便签 ID 以 `n_` 开头，分类以 `cat_` 开头，后接随机字节。
- 颜色统一转小写六位十六进制（如 `#3b82f6`）。
- 排序：置顶便签最前，然后按 `updatedAt` 从新到旧。
- 0.3.7 起，只有带时区且日历字段有效的 `pinnedAt` ISO 8601 时间戳才表示置顶；`asPinnedAt` 会拒绝 `Date.parse` 宽松接受的日历溢出日期（如 `2024-02-30`）和非 ISO 文本。创建未置顶便签时不写该字段，首次 `pin: true` 以当次 `nowIso()` 写入，重复置顶不改写它；`pin: false` 会删除 `pinnedAt`，之后再次 `pin: true` 会写入新的时间戳。`normalizeState` 会把合法值规范成 UTC ISO 并保留，缺失或非法时省略字段、按未置顶加载。
- 统一排序在 `normalizeState` 和每次成功 `commit` 时执行：先比较是否置顶，置顶组在未置顶组之前；两组内部都按 `updatedAt` 从新到旧。`updatedAt` 相同时按规范化/写入前的原数组索引保持相对次序（显式稳定排序，不随机），因此快照、写回文件和重启重新加载的顺序一致。编辑、改色或改标题都会刷新 `updatedAt`，便签只在所属分组内按新时间移动。
- 迁移限制：0.3.6 及更早版本没有持久化 `pinnedAt`，旧置顶只是把条目移到数组最前。仅凭数组顺序无法可靠区分旧置顶项和新便签，所以升级后旧数据一律视为未置顶，不会伪造置顶状态；原先的旧置顶需要用户重新置顶一次。
- 校验：活动便签最多 100 张，回收站最多 100 条，标题最多 120 字，内容最多 6000 字，`dueAt` 为可选严格 ISO 8601 时间，分类 24 个上限，至少保留 1 个分类，被活动或回收站便签引用的分类不能删除。
- 写入时先序列化到同目录临时文件再替换，然后重建 `index.json`；启动时如果 JSON 无法解析，会先把旧文件重命名为备份，再初始化默认数据并生成索引。
- 数据文件定位顺序：`DSH_STICKY_NOTES_FILE` → `DSH_PROFILE_DIR/sticky-notes-data/notes.json` → `~/.dsh/profiles/<DSH_PROFILE 或 desktop>/sticky-notes-data/notes.json`。

## 宿主工具

`ctx.tools.register(createStickyNotesTool(store))` 注册名为 `sticky_notes` 的工具；`ctx.systemPrompt.section` 以 `order: 91` 给模型一段简短使用引导。

- `list` / `get` / `add` / `update` / `delete` 分别对应便签的读取和写入；`list` 支持 `query` 和 `sort`，`add/update` 支持 `dueAt`，`delete` 移入回收站。`list_trash` / `restore` / `purge` / `empty_trash` 管理回收站。
- `save_category` / `delete_category` 修改颜色分类。
- 工具输出带分类 ID、颜色、创建/更新来源和时间；`add` 默认落到「普通」分类。
- 用户从 UI 写入时 `actor='user'`，DSH 写入时 `actor='dsh'`；界面显示「我」或「DSH」。

## HTTP API 与认证

- 路由：`ctx.webServer.register({ path: '/sticky-notes/api', kind: 'prefix', auth: 'anonymous', handler })`。
- 仅接受 `POST`：`/sticky-notes/api/snapshot` 返回当前状态，`/sticky-notes/api/mutate` 接收 `{action, payload}` 并执行 UI 端修改。两者成功时返回的快照都带 `indexFile`（索引绝对路径），客户端用它生成转发草稿的来源 footer。
- 所有请求在进入操作前经过 `connection.admit(req)` 的栅栏检查；未获准的请求返回 403，认证服务尚未就绪返回 503。该做法与仓库里已安装的 `dsh-better-sidebar` 对同源桌面 UI 的路由一致。
- 请求体上限 64 KiB；错误统一返回 `{ ok: false, error: { code, message } }`，并带 `Cache-Control: no-store`。

## 客户端交互

- `StickyNotesPane` 与 `StickyInlineSection` 各自通过轮询 `snapshot`（每 2 秒）并监听窗口聚焦、页面可见性来刷新数据，没有额外的自定义事件总线。
- 写操作通过 `mutate` 完成；成功后直接用返回的状态更新界面，并保存 `revision` 以避免旧响应覆盖新状态；会话内入口在新便签或已编辑便签变化后尽量让当前便签保持可见。
- `DeckView` 用纸张堆叠视觉（底层的两张色纸 + 当前卡）和圆点/左右按钮翻页；`EditorView` 提供新建/编辑表单，桌面大小两处入口都会使用；`CategoriesView` 提供分类颜色管理。
- `DeckView` 新增 `.dsn-toolbar`（搜索框 + 排序下拉）和无结果空态；`TrashView` 提供回收站列表、恢复、彻底删除和清空确认；`NoteCard` / `InlineNoteCard` 显示到期徽章，`EditorView` 显示可选提醒时间输入和清除按钮。
- 样式全部在 `client.js` 中注入一个 `<style data-plugin="@wyiad/dsh-sticky-notes-always-right">`，使用 CSS 变量适配明暗主题，并以容器查询适配窄侧栏和窄会话面板；不加载外部资源。会话内卡片是紧凑样式，弹窗有自己的全屏遮罩和层级。

## 验证记录

- 0.5.0：`npm run check` 通过；`npm test` 共 32 项全部通过（存储层 25、八语言 3、客户端 4）；`npm pack --dry-run` 含 31 个预期文件（含完整英文 README 与 6 张真实界面截图；归档约 1.03 MB、解包约 1.39 MB）。新增搜索/排序/提醒/回收站测试。通过真实 `sticky_notes` 工具在运行中的 DSH 0.3.0-rc.5 上冒烟验证了新增、搜索 `query`、`sort: due_asc`、移入回收站、`list_trash`、恢复、再次删除和彻底删除；临时测试便签已彻底移除，两张截图示例便签保留。已从 GitHub 安装 0.5.0（profile 依赖为 `github:WYIAD/dsh-sticky-notes-always-right`，重装后数据保留），并用识图/OCR 逐张核对六张中英文截图；截图已放入 `docs/assets/` 并嵌入中英文 README，详见 [TESTING.md](TESTING.md)。
- 0.4.1：`npm run check` 通过；`npm test` 共 27 项全部通过，新增取消置顶、重新置顶、多个置顶项中取消其一、双入口切换及按钮不收缩/可换行的守护测试；`npm pack --dry-run` 含 24 个预期文件（归档约 84 KB、解包约 309 KB）。发布者在界面中切换语言抽查过长标签并实测了置顶/取消置顶按钮，未发现挤压；`engines.dsh` 已收紧为精确的 `0.3.0-rc.5`。
- 0.4.0：`npm run check` 通过；`npm test` 共 24 项全部通过；`npm pack --dry-run` 含 24 个预期文件（归档约 81 KB、解包约 296 KB）。在 DSH 0.3.0-rc.5 中实际安装 0.4.0，旧数据的两张便签与六个默认分类在索引中正确带出 `nameKey`。详见 [TESTING.md](TESTING.md)。
- `node --check index.js`、`node --check client.js`、`node --check lib/store.js` 通过。
- `node --test test/store.test.js` 的 15 项数据层测试全部通过，覆盖原有索引/分类/持久化行为，以及 0.3.7 新增的 7 项置顶与排序回归：编辑未置顶便签后重排、`pinnedAt` 写入与跨重启保留、置顶组优先于更新时间更晚的未置顶组、多个置顶便签组内倒序、重复置顶保留原值、无/非法 `pinnedAt` 的旧数据兼容（含非 ISO 文本与 `2024-02-30` 日历溢出）、相同时间戳的稳定确定性次序。
- 在 DeepSeek Harness 0.3.0-rc.4 桌面端验证：
  - 右侧栏便签页、分类管理、置顶、删除、用户/DSH 来源标记正常，持久化读写正常。
  - 会话面板内「便签」位于上下文信息下方；内联翻页、内联新建、内联编辑并保存均成功，右侧栏同步更新；右侧栏与内联翻页互不干扰。
  - 「发给对话」弹窗支持目标列表、搜索和空结果提示；实际发送后跳到目标对话，输入框内为未发送草稿。测试草稿已清空，临时便签已删除，未改动原有便签。
- 0.2.1 修复验证：目标列表只包含当前工作区内可见的未归档会话；从右侧栏和会话面板两个入口发送后都正确跳到目标对话，草稿未发送。测试草稿和临时数据已清理，不包含真实用户便签。
- 0.3.0 来源回查验证（DeepSeek Harness 0.3.0-rc.5 桌面端，本地热重载）：重载后 `index.json` 自动生成，摘要条目带有指向 `notes.json` 的绝对 `stateFile`；转发后草稿末尾带有来源 ID 与索引路径（格式见 [README](../README.md)），按索引可在 `notes.json` 中找到同一 ID 的完整正文。测试草稿已清空，未改动原有便签。
- 0.3.3 会话内删除验证（DeepSeek Harness 0.3.0-rc.5 桌面端）：首次点「删除」只显示确认区；点「取消」便签保留；确认删除后临时便签被移除，相邻便签自动选中，原有便签保留。
- 0.3.7 置顶与排序验证：`node --check index.js`、`node --check client.js`、`node --check lib/store.js` 通过；`node --test test/store.test.js` 的 15 项测试通过。置顶写入与重复置顶保留 `pinnedAt`、置顶组优先、两组内 `updatedAt` 倒序及旧数据迁移限制均由上述回归测试验证。另在 DeepSeek Harness 0.3.0-rc.5 桌面端实测：未置顶首条显示图钉，点击后 `notes.json` 立刻写入 `pinnedAt` 且按钮消失；再新建未置顶便签仍排在置顶项之后；通过工具重复置顶只更新 `updatedAt`、保留原 `pinnedAt`；重载插件后顺序仍为置顶优先。临时便签已删除。
- 安装与更新：通常可由插件管理器加载；如果安装或更新后界面没有出现新入口，请重启应用或重新打开桌面端，不要只刷新页面。无需额外依赖或构建步骤。
