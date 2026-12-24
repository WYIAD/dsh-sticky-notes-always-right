# Security

## Supported versions

安全修复默认只面向最新版本（当前为 `0.4.0`）。

## Reporting a vulnerability

请不要在公开 issue 中披露未修复的安全问题。请通过本仓库 GitHub 的
[私密漏洞报告](https://github.com/WYIAD/dsh-sticky-notes-always-right/security/advisories/new)
提交，并尽量包括：

- 受影响的版本与 DSH 版本；
- 复现步骤或概念验证；
- 可能的影响范围；
- 你希望采用的披露方式（如适用）。

维护者会先确认问题、评估影响并准备修复，再与你协调公开时间。

## Scope notes

- 本插件是本地 DSH 插件，不收集遥测，不向外部服务上传数据。
- 便签数据保存在当前用户 profile 下的 `sticky-notes-data` 目录；拥有该账户文件读写权限的本地程序不受本插件隔离。
- 插件的 HTTP 路由依赖 DSH Host 的同源连接准入栅栏；部署在反向代理、共享主机或非默认网络拓扑时，请自行确认只有可信客户端可以访问 DSH。
