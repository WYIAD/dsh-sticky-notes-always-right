# 验证记录

本文件保留 0.3.0 至 0.3.7 的历史验证摘要，以及 0.3.9、0.4.0、0.4.1 与 0.5.0 的发布检查。数据层测试之外的人工交互验证属于当时版本在对应 DSH 桌面环境上的记录；新版本或新 DSH 版本仍建议在真实界面复测。

## 0.5.0（2026-12-24）搜索、排序、提醒与回收站

- 在 Windows + Node.js 24.19.0 上执行 `npm run check`：`index.js`、`client.js`、`lib/store.js` 均通过 `node --check`。
- 执行 `npm test`：**32 项测试全部通过**（`test/store.test.js` 25 项、`test/locales.test.js` 3 项、`test/client.test.js` 4 项），0 失败。
  - 数据层新增 4 项：`dueAt` 严格校验、带时区输入归一化 UTC、无效日期/类型被拒绝、设置/清除并同步索引；删除移入回收站、保留字段、恢复到活动便签、彻底删除与持久化；`emptyTrash` 返回数量；回收站引用分类保护、活动/回收站均 100 上限以及失败操作不改变状态。
  - 语言与客户端守护：八语言字典各新增 27 个键共 **132 个键**，键集合、非空字符串、`{when}` 等占位符一致；验证搜索、六种排序、到期徽章、回收站视图、回收站动作和 `dueAt` 工具参数均已接线，按钮仍不收缩。
- `npm pack --dry-run --json`：包含 31 个预期的发布文件（新增英文版 `README.en.md` 与 6 张 `docs/assets/` 截图），归档约 1.03 MB，解包约 1.39 MB。
- 开发阶段先通过 workspace 链接更新 DSH 0.3.0-rc.5 中的插件到 `0.5.0`；发布后已切换为从 GitHub 安装：profile 依赖为 `github:WYIAD/dsh-sticky-notes-always-right`，`plugin_manager` 返回 `applied`，profile 的 `node_modules` 中为实际安装副本（非 junction），包版本 `0.5.0`。重装前备份了数据（位于本地 artifacts，不随仓库发布）；重装后活动便签 2 张、回收站 2 张及修订号保持，正文与标题未丢失。
- 通过真实 `sticky_notes` 工具做了冒烟验证：新增带 `dueAt` 的临时便签（修订 17）→ `list` 用 `query: "smoke"` 与 `sort: "due_asc"` 命中并显示到期时间 → `delete` 移入回收站（修订 18）→ `list_trash` 看到删除时间与正文 → `restore`（修订 19）→ 再次 `delete`（修订 20）→ `purge` 彻底删除（修订 21）。验证后活动便签 2 张、回收站 0；两张截图示例便签正文、颜色未变，删除/恢复/清理操作从未作用于它们。
- 发布者随后实际使用了回收站与提醒日期，并把 `Oops！` 修正为英文半角 `Oops!`，又保留了中英文会话面板、侧栏主页面和回收站共 6 张真实截图；经代理用识图/OCR 逐张核对：按钮、搜索框、排序下拉、六个分类和正文均无重叠/截断，回收站标题「Oops! / My hand slipped!」「哎呀！/ 不小心手滑了！」与提醒徽章正确；提醒日期由发布者故意设为 2077-05-01，中文显示「到期：2077年5月1日 00:00」，英文显示 `Due May 1, 2077, 12:00 AM`，本地化一致且没有误判过期；紧急分类的徽章带分类强调色，并非报错。中文主页面曾在切换语言后暂时保留英文侧栏标签，刷新重截后显示「便签」；英文侧栏标签末尾被较窄的标签宽度略截为 `Sticky note`，发布者确认不修改。6 张图已放入 `docs/assets/` 并嵌入中英文 README。自动测试覆盖存储层和客户端逻辑；截图验收为静态视觉核对，交互逻辑仍以自动测试和工具冒烟为准。
- CI 维护：`.github/workflows/ci.yml` 的 `actions/checkout` 与 `actions/setup-node` 已升级到 `v7`，并加入手动触发 `workflow_dispatch`。0.5.0 推送后的 GitHub Actions 运行（run `51604009646`）结论为 **success**，Node 22 与 Node 24 任务都通过，不再出现 Node 20 action 弃用提示。

## 0.4.1（2026-12-24）置顶切换与按钮布局

- 在 Windows + Node.js 24.19.0 上执行 `npm run check`：`index.js`、`client.js`、`lib/store.js` 均通过 `node --check`。
- 执行 `npm test`：**27 项测试全部通过**（`test/store.test.js` 21 项、`test/locales.test.js` 3 项、`test/client.test.js` 3 项），0 失败。
  - 数据层新增：`pin: false` 清除 `pinnedAt` 并落盘、取消后可按新时间重新置顶并生成新 `pinnedAt`、两个置顶项中取消其一时剩余置顶项仍在未置顶项前、字符串 `"false"` 被拒绝为无更新。
  - 语言与客户端守护：八字典新增 `unpin` 共 105 个键；侧栏与会话面板卡片都渲染 `aria-pressed` 置顶切换；置顶按钮未置顶/已置顶文案与图标切换；操作按钮 `flex: 0 0 auto` 不收缩、底栏和操作容器可换行。
- `npm pack --dry-run --json`：包含 24 个预期的发布文件，归档约 84 KB，解包约 309 KB。
- 已通过 workspace 链接目录更新已安装插件（`@wyiad/dsh-sticky-notes-always-right@0.4.1`）；运行中 `sticky_notes` 的工具 schema 已确认带 `pin: false` 说明。发布者刷新后实测：切换语言查看长文案没有挤到/重叠，置顶与取消置顶按钮在界面中工作正常。上述为发布者人工抽查，不替代逐语言全量截图回归。
- `engines.dsh` 按发布者要求收紧为精确版本 `0.3.0-rc.5`；其他 DSH 版本待实测后再声明兼容。
- 已创建公开仓库 `https://github.com/WYIAD/dsh-sticky-notes-always-right` 并推送 `main`。GitHub Actions CI 首次运行（run `51601322739`）结论为 **success**：Node 22 与 Node 24 两个任务都通过语法检查和全部 27 项测试。运行器同时提示 `actions/checkout@v4` / `actions/setup-node@v4` 的 Node 20 已弃用警告（被强制以 Node 24 执行），不影响本次结果；后续可升级 action 主版本消除警告。

## 0.4.0（2026-12-24）多语言与分类本地化

- 在 Windows + Node.js 24.19.0 上执行 `npm run check`：`index.js`、`client.js`、`lib/store.js` 均通过 `node --check`。
- 执行 `npm test`：**24 项测试全部通过**（`test/store.test.js` 19 项、`test/locales.test.js` 3 项、`test/client.test.js` 2 项），0 失败。
  - 新增数据层回归：内置分类 `nameKey`；0.3.x 未改名中文默认自动迁移；改过名的内置分类（包括恰好改成英文默认拼写的）与自定义分类保留字面名；仅改颜色保留语义键；改名清除语义键；重复内置 id 被重新编号后不标记为默认分类；索引包含 `nameKey`。
  - 新增语言与客户端守护：八个字典均为 104 个键且键集合、占位符一致；`dateLocale` 正确；八份 `locale/*.json` 和详情文档存在；颜色选择区为两列 Grid、对勾槽位始终保留、长标签两行截断、本地化分类名接入卡片与草稿。
- `npm pack --dry-run --json`：包含 24 个预期的发布文件（含 `docs/DETAIL.en.md`、八份 `locale/*.json` 与三份测试文件；不含 `.github`、`.gitignore` 或本地环境文件）；归档约 81 KB，解包约 296 KB。
- 在真实 DSH 0.3.0-rc.5 桌面环境中：安装前备份现有便签数据；移除旧的 `@local/dsh-sticky-notes@0.3.7` 后，从工作区目录安装 `@wyiad/dsh-sticky-notes-always-right@0.4.0`，`plugin_manager` 返回 `applied`。启动后 `index.json` 中两条既有便签的分类摘要均带上了对应的 `nameKey`，便签数量和正文保持；`notes.json` 采用“下次写入时落盘 migrated 字段”的惰性迁移，加载内存状态已正确识别。
- 用户在 0.4.0 客户端初步确认：右侧栏分类选项每行排列正常。随后把长标签改为“最多两行换行、保留对勾固定槽位”；0.4.1 时发布者实测切换语言查看长文案，未发生挤压或重叠。
- 新增六种语言（日、西、法、德、俄、巴葡）的文案为本次发布的初稿，键集合、非空字符串与占位符已自动校验；尚未经母语者逐条审校，建议发布前重点抽查俄语单复数和较长按钮文案。
- 已核对 DSH 0.3.0-rc.5 官方 `dsh-client-locale`：当前内置界面语言为 `zh/en/ja/es/fr/de/ru/pt` 八种；本版本覆盖该集合。后续 DSH 若新增语言（或加入第三方语言包），本插件不会自动翻译新语言，会走英文回退；需要时另增字典。

## 0.3.9（2026-12-24）发布整理检查

- 在 Windows + Node.js 24.19.0 上执行 `npm run check`：`index.js`、`client.js`、`lib/store.js` 均通过 `node --check`。
- 执行 `npm test`：15 项测试全部通过，0 失败，耗时约 0.7 秒。
- `npm pack --dry-run --json`：包含 15 个预期的发布文件（README、LICENSE、CHANGELOG、SECURITY、docs、icon、locale、源码、package.json 与测试），未包含 `.gitignore`、`.github` 或本地环境文件；归档约 58 KB，解包约 224 KB。
- 核对当前实际运行的 DSH 为 `0.3.0-rc.5`。本次仅在发布副本中调整包名、元数据和文档，未在安装态中重新装载 0.3.9；真实界面回归仍需在发布前安装新的包名后复测。
- 0.3.9 未改动跨对话草稿附加本地索引绝对路径的行为。
- 命名依据：DSH 会话面板的标题栏开关固定为第一个工具按钮，不提供插件自定义位置；面板内分栏可由用户拖动调整顺序。因此发布名采用 `always-right` 后缀。

> 历史说明：0.3.9 当时仅存在于工作区发布副本，安装态还是本地目录链接的 `@local/dsh-sticky-notes@0.3.7`。该副本随后发展为 0.4.0 并已安装，见上节。

## 0.3.7 数据层验证

`index.js`、`client.js`、`lib/store.js` 的语法检查通过；`node --test test/store.test.js` 共 15 项测试全部通过，其中 7 项新增回归覆盖：编辑未置顶便签后按 `updatedAt` 立即重排、置顶写入 `pinnedAt` 并跨重启保留、置顶组优先于更新时间更晚的未置顶组、多个置顶便签组内按 `updatedAt` 倒序、重复置顶保留原 `pinnedAt`、无 `pinnedAt`／非法 `pinnedAt`（含非 ISO 文本与 `2024-02-30` 日历溢出）的旧数据兼容、相同时间戳的稳定次序。在 DeepSeek Harness 0.3.0-rc.5 中实际点击未置顶首条的图钉后，`notes.json` 写入 `pinnedAt`；重复置顶保留该值，新建未置顶便签仍排在置顶项之后，重载插件后顺序保持。验证用临时便签均已删除。

## 0.3.0–0.3.7 人工验证摘要

在 DeepSeek Harness 0.3.0-rc.5 桌面版做过人工验证，覆盖右侧栏与会话面板的查看、新建、编辑、翻页和同步，会话内删除的取消与二次确认，跨对话未发送草稿，以及按索引回查来源便签；其中右侧栏、会话面板和跨对话草稿的核心功能也曾在 0.3.0-rc.4 验证。测试用的临时便签和草稿在完成后已清理。更细的逐版本记录见 [DETAIL.md](DETAIL.md#验证记录)。

## 发布前仍建议由发布者完成

- 0.5.0 已完成回收站与提醒日期界面的发布者实机验收、截图核对和 GitHub 安装验证；发布前若想更稳，可继续抽查六种排序、搜索无结果/清除状态，以及未来在俄语/德语窄宽度下的新工具栏。
- 发布者已抽查切换语言后的长标签与置顶按钮。发布前若想更稳妥，可再把八种语言在窄右侧栏、会话面板、分类管理、编辑便签和分享弹窗逐一切换一遍。
- 在升级前如有真实数据，先备份 `sticky-notes-data`；测试自定义分类改名后不再随语言变化、仅改颜色后仍随语言变化。
- 如需发布到 npm，再在已登录且拥有 `@wyiad` scope 的 npm 账号下执行发布流程；本仓库不包含 npm 凭据。
- 6 张真实截图已放入 `docs/assets/`，并嵌入中英文 README。
- GitHub 公开仓库已创建并推送；GitHub Releases、npm 与社区目录等发布渠道由发布者确认后执行。
