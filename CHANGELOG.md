# Changelog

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
