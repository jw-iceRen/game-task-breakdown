# Game Task Breakdown

[English](README.md) | 简体中文

Game Task Breakdown 是一个 Codex 技能，用于把游戏功能需求整理成可维护的交付管理体系。它可以帮助 AI 助手生成主需求文档、原子任务清单、依赖链、验收清单、决策记录、未决问题列表，以及单文件 HTML 任务工作台。

这个技能适合游戏研发场景，尤其是需要同时管理功能范围、客户端/服务端行为、内容生产流程、UI 状态、美术/音频/VFX 依赖和 QA 证据的项目。

## 生成内容

默认输出结构如下：

```text
docs/v3.x/
  index.html
  requirements.txt
  atomic-tasks.txt
  dependency-chains.txt
  acceptance-checklist.txt
  decisions.txt
  open-questions.txt
  server.js
```

- `requirements.txt`：产品目标、玩家体验、范围、规则和验收边界的事实来源。
- `atomic-tasks.txt`：当前 sprint 或高风险链路的实施任务，每个任务应足够小，可以由一次聚焦的 AI 执行完成。
- `dependency-chains.txt`：前置依赖、阻塞项、解锁条件和可并行工作。
- `acceptance-checklist.txt`：可观察的 QA 步骤、边界场景、失败场景和证据要求。
- `decisions.txt`：已选择方案、原因、时间和影响范围。
- `open-questions.txt`：未决问题及其阻塞的需求或任务。
- `index.html`：可视化任务工作台，包含 TXT 源文件阅读、首页概览、需求树、依赖链、下一步视图、决策面板、一致性检查、导出和可选写回能力。
- `server.js`：可选的本地写回服务，用于交互式看板。

## 安装

将仓库克隆到 Codex 技能目录：

```powershell
git clone https://github.com/jw-iceRen/game-task-breakdown.git "$env:USERPROFILE\.codex\skills\game-task-breakdown"
```

安装后重启 Codex 或刷新技能列表，然后通过技能名调用：

```text
Use $game-task-breakdown to break this game feature document into requirements, tasks, progress visualization, and acceptance checks.
```

## 推荐用法

功能范围还不稳定时，先整理需求：

```text
Use $game-task-breakdown to整理这个版本的主需求，先不要拆成原子任务。
```

近期范围明确后，再拆执行任务：

```text
Use $game-task-breakdown to拆当前 sprint 的原子任务，并标出依赖和阻塞问题。
```

需要协作和进度管理时，生成任务工作台：

```text
Use $game-task-breakdown to生成 index.html 工作台，展示源文件、需求树、依赖链、下一步、阻塞项、状态统计和一致性检查。
```

实现进入验收阶段时，生成验收材料：

```text
Use $game-task-breakdown to为这些任务生成验收清单，包含边界、失败场景和证据要求。
```

## 设计原则

- TXT 文件是可维护的事实来源。
- HTML 是可视化入口，不是规范数据源。
- 需求描述“要做什么”和“不做什么”。
- 任务描述实施动作。
- 验收描述证明方式。
- 决策记录选项、原因和影响范围。
- 原子任务应当只有一个负责人类型、一个交付物和一个可测试的完成标准。

## 仓库结构

```text
.
  SKILL.md
  README.md
  README.zh-CN.md
  assets/
    *-template.txt
    progress-board-template.html
    server-template.js
  references/
    breakdown-taxonomy.md
    decomposition-audit.md
    dependency-question-flow.md
    document-quality-check.md
    layered-output-strategy.md
    requirement-tree-workflow.md
    task-status-workflow.md
  agents/
    openai.yaml
```

## 隐私与项目安全

本仓库只应包含通用技能说明、可复用模板和示例占位数据，不应包含私有项目名称、凭证、客户数据、专有设计文档、生产环境地址或本地机器路径。

发布前建议运行扫描：

```powershell
rg -n "(secret|token|password|api[_-]?key|authorization|bearer|confidential|internal|C:\\\\|Users\\\\|F:\\\\)" .
```

提交前请人工确认所有命中项。

## 关于 GitHub 语言切换

GitHub 仓库 README 不提供内置的自动语言切换控件。开源项目常用做法是维护多份 README，并在顶部互相链接：

- `README.md`：默认语言，通常使用英文。
- `README.zh-CN.md`：简体中文说明。
- 顶部添加 `English | 简体中文` 这样的互链。

如果需要真正的按钮式语言切换，可以使用 GitHub Pages 搭建文档站，例如 `docs/index.html` 或 Docusaurus/VitePress/MkDocs，并在页面里实现语言切换。

## License

本项目使用 MIT License，详见 `LICENSE`。
