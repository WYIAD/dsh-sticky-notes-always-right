# Changelog

## [0.4.1] - 2026-12-24

置顶操作补全：两个入口都能置顶，也能取消置顶。

### Added

- 会话面板的内嵌便签卡片底部新增「置顶 / 取消置顶」按钮，不用再切到右侧栏。
- 八种语言的字典各新增 `unpin` 文案（如「取消置顶」/ `Unpin` / `Открепить` / `Anheftung lösen`）。
- 新增存储层与界面守护测试：取消置顶清除 `pinnedAt` 并持久化、重新置顶写入新的 `pinnedAt`、多个置顶项中取消其一时剩余置顶仍在前面、两个卡片都有置顶切换、操作按钮不收缩且底栏可换行。

### Changed

- `updateNote` 支持 `pin: false`：清除 `pinnedAt`，更新 `updatedAt`，便签回到未置顶组（按更新时间排序）。`pin: true` 的行为保持不变；非布尔值不会被当作取消置顶。
- `sticky_notes` 工具接受布尔 `pin` 并同步更新参数说明；DSH 可用 `pin: false` 代用户取消置顶。
- 右侧栏卡片与会话面板卡片在已置顶时显示「取消置顶」与向下箭头图标，并使用 `aria-pressed` 标识当前状态；未置顶时仍显示「置顶」。
- 操作按钮改为 `flex: 0 0 auto`（不收缩），操作容器允许换行；底栏允许换行，窄栏和长语言标签下按钮会整组换行而不会重叠、互相挤压或截成缩略。会话面板底栏原先不换行，本次一并修正。
- `engines.dsh` 从 `^0.3.0-rc.5` 收紧为精确版本 `0.3.0-rc.5`：0.3.0-rc.5 是唯一实际运行验证过的 DSH 版本，其他版本待实测后再放宽。
- README 与实现说明同步改用精确兼容声明；`sticky_notes` 的 `pin: false` 已重新装载并由运行中工具 schema 确认。

### Unchanged

- 数据格式、跨对话草稿行为、分类本地化与八语言字典结构不变；已有置顶便签的 `pinnedAt` 保留，升级后直接显示「取消置顶」。

## [0.4.0] - 2026-12-24

多语言与分类体验更新。

### Added

- 界面支持 DSH 0.3.0-rc.5 官方内置的全部八种语言：`zh`、`en`、`ja`、`es`、`fr`、`de`、`ru`、`pt`。新增 `client.js` 中的日、西、法、德、俄、巴葡字典，以及 `locale/` 下对应的插件标题/简介元数据；每种语言 104 个键，其中 `zh`/`en` 仍为基线。
- 新增 `docs/DETAIL.en.md`：非中文界面语言的插件详情页显示英文实现说明；中文界面继续使用中文 `docs/DETAIL.md`。
- 六个内置分类支持按界面语言显示默认名称（如中文 `紧急 · P0`、英文 `Urgent · P0`、德文 `Dringend · P0`、俄文 `Срочно · P0`）。存储层用 `nameKey` 标记未改名的内置分类；`index.json` 条目附带可选 `nameKey`。
- 新增 `test/locales.test.js`，检查八语言键集合、占位符、日期区域设置和元数据文件；新增内置分类迁移、保留自定义名等数据层回归测试。

### Changed

- 旧 0.3.x 数据在加载时自动识别未改名的中文默认分类并补上 `nameKey`；改过名的内置分类、自定义分类保持字面名称，永不自动翻译。仅改颜色保留语义键，改名会清除语义键。
- 用户可见的分类名（标签、编辑器、图例、分类管理、转发草稿标题及无障碍标签）统一走当前语言的显示名。
- 相对时间改用 `Intl.RelativeTimeFormat`，便签数量按 `Intl.PluralRules` 选择单复数；`goToNote` 改为 `{number}` 占位符模板，改善俄语等语言的语序与变格。
- 新建/编辑便签的分类颜色选择区改为两列等宽网格：默认六类固定三行；对勾始终预留固定宽度，选中不会引起换行或跳动；较长标签最多两行，完整文本保留在悬停提示中。
- 面向模型的 `sticky_notes` 工具说明清理了中文硬编码（`便签`、`普通` 等），改为英文通用描述。
- 包摘要、关键词和兼容性说明更新为 0.4.0；兼容范围仍为 `engines.dsh: "^0.3.0-rc.5"`。

### Unchanged

- 便签数据结构、HTTP API、`sticky_notes` 工具接口保持兼容；现有正文、颜色、置顶、排序与跨对话草稿逻辑不变。
- 跨对话草稿末尾仍按设计附便签 ID 和本地索引绝对路径。
- 数据仍然只保存在本机；无遥测、无外部网络请求。

## [0.3.9] - 2026-12-24

公开发布整理版；运行时逻辑、数据格式与 0.3.7 保持一致。

### Changed

- 包名由本地占位名 `@local/dsh-sticky-notes` 改为 **`@wyiad/dsh-sticky-notes-always-right`**，同步更新插件注册名、客户端模块 ID、索引元数据、测试与文档；插件行 id `dsh-sticky-notes` 和索引 schema `dsh-sticky-notes-index/v1` 保持不变。
- 仓库地址与 npm 元数据指向 `WYIAD/dsh-sticky-notes-always-right`（GitHub 仓库与 npm 包需发布者创建/发布后生效）。
- `package.json` 增加 `engines.dsh: "^0.3.0-rc.5"` 与 `engines.node: ">=22"`，避免旧版 DSH 误装不兼容的插件版本。
- 补充 `author`、`repository`、`homepage`、`bugs` 与 `publishConfig` 等发布元数据，并将包摘要改为“Always-right stacked sticky notes…”的英文简介。
- README 改为面向使用者的 GitHub 安装说明；本地目录安装归入开发章节，并补充发布前验证记录入口。
- 细化兼容性说明：0.3.9 以 DSH 0.3.0-rc.5 兼容声明为基线；更早的 rc.4 验证属于历史记录，不在本版本声明的兼容范围内。

### Added

- 新增 `CHANGELOG.md`、`SECURITY.md`、`docs/TESTING.md` 和 GitHub Actions CI（Node 22 / 24）。
- 新增 `npm run check` 脚本，一次完成 `index.js`、`client.js`、`lib/store.js` 的语法检查。
- 新增 `.gitignore`，忽略依赖、打包产物、日志、本地环境和编辑器文件。

### Unchanged

- 不改动运行时行为和交互逻辑；便签数据格式、HTTP API 与 `sticky_notes` 工具接口保持不变。
- 跨对话草稿仍按原设计在末尾附便签 ID 与本地索引绝对路径。
- 原有数据层 15 项测试全部保留并通过；0.3.7 的置顶、排序和旧数据迁移行为不变。

## [0.3.8] - 2026-12-24（未发布的整理草案）

- 首次发布准备：改为 `@wyiad/dsh-sticky-notes` 草案包名，补充发布元数据、兼容范围、文档、CI 与 `.gitignore`。
- 该草案未推送、未发布，包名和部分文档表述已被 0.3.9 取代。

## Earlier versions

- `0.3.7`：置顶写入并保留 `pinnedAt`，置顶组与未置顶组各自按 `updatedAt` 倒序，新增相关回归测试。
- 更早版本的修复与验证记录见 [docs/TESTING.md](docs/TESTING.md) 与 [docs/DETAIL.md](docs/DETAIL.md)。
