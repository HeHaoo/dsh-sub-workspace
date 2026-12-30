# dsh-sub-workspace

![version](https://img.shields.io/badge/version-0.3.0-blue) ![npm](https://img.shields.io/npm/v/dsh-sub-workspace) ![license](https://img.shields.io/badge/license-MIT-green)

给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的**工作区**增加「附属路径」：
在当前工作区目录之外，额外允许写入若干目录。配置**按工作区隔离**，增删后**下一次工具调用立即生效**。

## 功能

- **工作区级隔离**：每个工作区的附属路径独立保存，互不影响；同一工作区下的会话共享配置。
- **无需改动官方实现**：通过包裹沙箱策略，官方 `write` / `edit` / `bash` 等工具直接识别附属路径。
- **立即生效**：增删路径后下一次工具调用即可写入，无需重启 DSH，也无需重开会话。
- **多种路径写法**：支持绝对路径、`~/` 家目录路径，以及相对当前工作区的路径。
- **安全校验**：只接受已存在的物理目录，拒绝软链、不存在的路径和普通文件。
- **两种管理方式**：侧栏工作区行的行内按钮 + 管理面板，或让模型调用 `sub_workspace` 工具。
- **中英文界面**：按钮、面板、插件说明与详情文档跟随 DSH 的语言设置（中文 / English）。

## 安装

在 Harness Desktop 中打开 **插件 → 添加插件**，输入以下任意一项：

- npm 包名：`dsh-sub-workspace`
- Git 仓库地址：`https://github.com/HeHaoo/dsh-sub-workspace.git`

安装完成后**重启 DSH**。

## 使用

侧栏每个工作区行末尾会有一个行内按钮（中文界面为 **「附属区」**，English 为 **Affiliate**）。
点击打开 **「附属工作区」** / **Affiliate workspaces** 面板：

- 列出当前工作区的附属路径，每条可以**移除**；
- 在输入框填写路径后点击**添加**或按 Enter。

路径写法：

| 写法 | 结果 |
| --- | --- |
| 绝对路径 | 直接使用（Windows 示例：`D:\src\other-repo`） |
| `~/src/other-repo`、`~` | 展开为用户 home 目录 |
| `../other-repo`、`./sibling` | 相对当前工作区目录解析 |
| `~someuser/...` | 不支持，会明确报错而不是猜测用户目录 |

相对路径始终以**当前工作区目录**为基准，而不是进程启动目录，所以切换工作区后同一个相对写法指向各自目录。

也可以直接对模型说：「把 ~/dev/my-api-service 加到这个工作区的附属路径」。模型会调用 `sub_workspace` 工具，支持 `list` / `add` / `remove` / `set` / `check`。

改完**下一次工具调用即刻生效**。

## 路径规则

- 必须是**已存在**的**目录**；
- 不接受软链：`realpath` 解析出的物理路径必须与填写的路径一致；
- `~` 先展开；相对路径先按工作区目录解析；之后走完全相同的检查链，因此软链禁令对所有写法一视同仁。

作用域是**工作区**而不是会话：同一目录下的所有会话共享同一份附属路径。

## 已知限制

1. 只在 `workspace-write` 模式下生效；`read-only` 与 `danger-full-access` 模式不需要额外授权。
2. 依赖 DSH 的 `sandboxPolicy` / `workspaceRegistry` 服务；缺少这些服务的环境不会激活本插件。
3. 运行中进程外部的改动（例如手动编辑 `~/.dsh/sub-workspace/affiliates.json`）最多约 1 秒后生效；通过面板或工具进行的改动立即生效。
4. 升级插件后需要重启 DSH。

## 更新日志

### 0.3.0

- 适配 DSH 0.4：工作区目录改为从默认环境解析，修复部分工作区不显示「附属区」按钮的问题。
- 界面文案、插件标题/说明和详情文档跟随 DSH 语言设置（中文 / English），支持运行时即时切换。
- 按钮文案调整为「附属区 / Affiliate」，面板与插件显示名为「附属工作区 / Affiliate workspaces」。

### 0.2.1

- 支持相对工作区路径（`../other-repo`、`./sibling` 等）。
- 相对路径与绝对路径、`~/` 使用相同的校验规则：目录必须存在、拒绝软链。

## License

MIT
