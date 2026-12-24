# 验证记录

本文件保留 0.3.0 至 0.3.7 的历史验证摘要，以及 0.3.9、0.4.0 与 0.4.1 的发布检查。数据层测试之外的人工交互验证属于当时版本在对应 DSH 桌面环境上的记录；新版本或新 DSH 版本仍建议在真实界面复测。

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

- 发布者已抽查切换语言后的长标签与置顶按钮。发布前若想更稳妥，可再把八种语言在窄右侧栏、会话面板、分类管理、编辑便签和分享弹窗逐一切换一遍。
- 在升级前如有真实数据，先备份 `sticky-notes-data`；测试自定义分类改名后不再随语言变化、仅改颜色后仍随语言变化。
- 如需发布到 npm，再在已登录且拥有 `@wyiad` scope 的 npm 账号下执行发布流程；本仓库不包含 npm 凭据。
- **截图尚未提供**：发布者补充后再放入 `docs/assets/`、嵌入 README 并提交。
- 仓库推送与发布渠道（GitHub Releases / npm / 社区目录）由发布者确认后执行。
