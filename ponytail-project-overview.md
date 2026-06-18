# Ponytail 项目详解

> 来源: https://github.com/DietrichGebert/ponytail.git
> 克隆日期: 2026-06-18

---

## 一、项目是什么？

**Ponytail** 是一个 **AI 代理（Agent）技能插件**，灵感来自一个经典形象——公司里那个扎着马尾辫、戴椭圆眼镜、比版本控制系统资历还老的资深开发者。你给他看 50 行代码，他一言不发，用 1 行替换了它，而且能用。

Ponytail 把这个"懒惰但高效"的资深开发者人格注入到你的 AI 编程助手中。

### 核心理念

**"最好的代码是你从未写过的代码。"**

Ponytail 强制 AI 代理在写代码前通过一个**决策阶梯（Ladder）**：

```
1. 这个东西真的需要存在吗？     → 不需要：跳过（YAGNI）
2. 标准库能做吗？               → 用标准库
3. 原生平台特性能覆盖吗？       → 用原生特性（如 <input type="date"> 而非引入日期选择器库）
4. 已安装的依赖能解决吗？       → 用它，不加新依赖
5. 一行代码能搞定吗？           → 就写一行
6. 以上都不行：                 → 写最小可运行代码
```

### 效果数据

| 指标     | 改善幅度    |
| -------- | ----------- |
| 代码行数 | 减少 80-94% |
| 执行速度 | 快 3-6 倍   |
| API 成本 | 降低 42-75% |

### 支持的 AI 代理/编辑器

Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI、OpenClaw、GitHub Copilot（CLI + 编辑器）、Cursor、Windsurf、Cline、Aider、Kiro、pi —— 共 **13+ 个平台**。

---

## 二、目录树

```
ponytail/
│
├── AGENTS.md                          # 通用代理指令文件（紧凑版规则）
├── LICENSE                            # MIT 许可证
├── README.md                          # 项目主文档
├── package.json                       # Node.js 包配置
├── opencode.json                      # OpenCode 插件配置
├── gemini-extension.json              # Gemini CLI/Antigravity 扩展清单
│
├── assets/                            # 静态资源
│   ├── logo.png                       #   项目 Logo（亮色）
│   ├── logo-dark.png                  #   项目 Logo（暗色）
│   ├── logo-dark.svg                  #   Logo SVG 源文件
│   ├── social-preview.png             #   社交媒体预览图
│   └── benchmark-3model.svg           #   基准测试对比图
│
├── benchmarks/                        # 基准测试套件
│   ├── README.md                      #   基准测试说明与复现方法
│   ├── promptfooconfig.yaml           #   promptfoo 配置（Claude 模型）
│   ├── promptfooconfig.gpt.yaml       #   promptfoo 配置（GPT）
│   ├── promptfooconfig.gpt-newest.yaml#   promptfoo 配置（最新 GPT）
│   ├── promptfooconfig.gemini.yaml    #   promptfoo 配置（Gemini）
│   ├── benchmark-local.py             #   本地模型（Ollama）基准测试脚本
│   ├── behavior.js                    #   行为基准测试
│   ├── behavior.yaml                  #   行为测试配置
│   ├── correctness.js                 #   正确性测试
│   ├── correctness.test.js            #   正确性测试验证
│   ├── claude-email.js                #   Claude 邮件任务测试
│   ├── model-email.js                 #   模型邮件任务测试
│   ├── loc.js                         #   代码行数统计
│   ├── robustness-audit.js            #   鲁棒性审计
│   ├── generate-examples.mjs          #   示例生成脚本
│   ├── prompts.json                   #   测试提示词集合
│   ├── arms/                          #   基准测试各分支（对比组）
│   │   ├── baseline.js                #     无技能基线
│   │   ├── caveman.js                 #     Caveman 技能（竞品对比）
│   │   ├── caveman-SKILL.md           #     Caveman 技能定义
│   │   └── ponytail.js                #     Ponytail 技能
│   └── results/                       #   基准测试结果报告
│       ├── 2026-06-12-caveman-vs-ponytail.md
│       ├── 2026-06-12-v4-hardening-vs-caveman.md
│       ├── 2026-06-15-llama3.2-local.md
│       ├── 2026-06-16-correctness-gate-fix.md
│       ├── 2026-06-16-robustness-audit.md
│       └── 2026-06-17-cost-verification.md
│
├── commands/                          # Slash 命令定义（TOML 格式）
│   ├── ponytail.toml                  #   /ponytail - 切换强度等级
│   ├── ponytail-review.toml           #   /ponytail-review - 过度工程审查
│   ├── ponytail-audit.toml            #   /ponytail-audit - 全仓库审计
│   ├── ponytail-debt.toml             #   /ponytail-debt - 技术债台账
│   └── ponytail-help.toml             #   /ponytail-help - 帮助信息
│
├── docs/                              # 文档
│   └── agent-portability.md           #   各 AI 代理的适配说明对照表
│
├── examples/                          # 实际模型输出示例（有/无 Ponytail 对比）
│   ├── README.md                      #   示例索引
│   ├── email-validation.md            #   邮箱验证：75行 → 3行
│   ├── debounce.md                    #   防抖函数：116行 → 10行
│   ├── csv-sum.md                     #   CSV 求和：20行 → 3行
│   ├── react-countdown.md             #   React 倒计时：267行 → 9行
│   └── rate-limit.md                  #   速率限制：128行 → 10行
│
├── hooks/                             # 生命周期钩子（Session/UserPrompt 事件）
│   ├── hooks.json                     #   Claude Code 钩子配置
│   ├── copilot-hooks.json             #   Copilot CLI 钩子配置
│   ├── ponytail-activate.js           #   会话启动时激活 Ponytail 模式
│   ├── ponytail-config.js             #   配置读写（默认模式、持久化）
│   ├── ponytail-instructions.js       #   指令注入逻辑（构建规则文本）
│   ├── ponytail-mode-tracker.js       #   用户输入时追踪模式切换
│   ├── ponytail-runtime.js            #   运行时工具函数
│   ├── ponytail-statusline.ps1        #   Windows PowerShell 状态栏脚本
│   └── ponytail-statusline.sh         #   Unix/macOS 状态栏脚本
│
├── pi-extension/                      # pi 代理框架扩展
│   ├── index.js                       #   扩展入口（指令注入 + 命令注册）
│   ├── package.json                   #   扩展包配置
│   └── test/                          #   扩展测试
│       ├── extension.test.js
│       └── helpers.test.js
│
├── scripts/                           # 开发辅助脚本
│   ├── check-rule-copies.js           #   检查各代理规则副本是否与 AGENTS.md 同步
│   └── build-openclaw-skills.js       #   从 skills/ 生成 OpenClaw 技能包
│
├── skills/                            # 核心技能定义（可移植的 SKILL.md 文件）
│   ├── ponytail/                      #   主技能：懒惰开发者模式
│   │   └── SKILL.md                   #     决策阶梯、规则、强度等级定义
│   ├── ponytail-review/               #   审查技能：针对 diff 的过度工程审查
│   │   └── SKILL.md                   #     标签系统（delete/stdlib/native/yagni/shrink）
│   ├── ponytail-audit/                #   审计技能：全仓库过度工程扫描
│   │   └── SKILL.md                   #     按影响排序的审计报告
│   ├── ponytail-debt/                 #   技术债技能：收集 ponytail: 标记的捷径
│   │   └── SKILL.md                   #     扫描 ponytail: 注释生成债务台账
│   └── ponytail-help/                 #   帮助技能：快速参考卡片
│       └── SKILL.md                   #     命令和模式速查
│
└── tests/                             # 测试套件
    ├── behavior.test.js               #   行为一致性测试
    ├── commands.test.js               #   命令解析测试
    ├── copilot-plugin.test.js         #   Copilot 插件测试
    ├── correctness.test.js            #   正确性测试
    ├── gemini-extension.test.js       #   Gemini 扩展测试
    ├── hooks.test.js                  #   钩子逻辑测试（Unix）
    ├── hooks-windows.test.js          #   钩子逻辑测试（Windows）
    ├── openclaw-skills.test.js        #   OpenClaw 技能包一致性测试
    └── opencode-plugin.test.js        #   OpenCode 插件测试
```

---

## 三、各目录/文件作用详解

### 根目录文件

| 文件                    | 作用                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `AGENTS.md`             | **紧凑版规则文件**。不支持技能系统的 AI 代理（如 Cursor、Windsurf、Cline、Kiro）直接读取此文件作为指令。内容是决策阶梯和核心规则的精简版。 |
| `package.json`          | Node.js 包描述，定义测试命令 `npm test`，声明 pi 框架的扩展和技能路径。                                                                    |
| `opencode.json`         | OpenCode AI 编辑器的插件入口配置，指向 `.opencode/plugins/ponytail.mjs`。                                                                  |
| `gemini-extension.json` | Gemini CLI / Antigravity CLI 的扩展清单，声明名称、版本、描述和上下文文件名。                                                              |
| `LICENSE`               | MIT 开源许可证。                                                                                                                           |

### `assets/` — 静态资源

存放项目 Logo（亮色/暗色/SVG）和基准测试结果的可视化图表（SVG）。用于 README 展示和社交媒体分享。

### `benchmarks/` — 基准测试

**目的**：量化证明 Ponytail 的效果。

- **三组对比（Arms）**：无技能基线 vs Caveman 技能 vs Ponytail 技能
- **三个模型**：Claude Haiku、Sonnet、Opus
- **五个任务**：邮箱验证、防抖函数、CSV 求和、React 倒计时、速率限制
- **方法**：每个组合跑 10 次取中位数，统计代码行数、延迟、成本
- `promptfooconfig*.yaml` 定义不同模型的测试配置
- `benchmark-local.py` 支持通过 Ollama 测试本地模型
- `arms/` 存放各对比组的技能定义
- `results/` 存放日期标注的测试结果报告

### `commands/` — Slash 命令定义

TOML 格式的命令定义文件，被支持技能的 AI 代理（Claude Code、Codex、Gemini CLI 等）自动发现并注册为 `/ponytail`、`/ponytail-review` 等斜杠命令。

| 命令                                 | 功能                                  |
| ------------------------------------ | ------------------------------------- |
| `/ponytail [lite\|full\|ultra\|off]` | 切换强度等级                          |
| `/ponytail-review`                   | 审查当前 diff 的过度工程              |
| `/ponytail-audit`                    | 全仓库过度工程审计                    |
| `/ponytail-debt`                     | 收集 `ponytail:` 捷径标记生成债务台账 |
| `/ponytail-help`                     | 快速参考                              |

### `docs/` — 文档

`agent-portability.md` 详细列出了每个 AI 代理/编辑器使用哪些文件来加载 Ponytail 规则，是适配器映射的权威参考。

### `examples/` — 对比示例

真实模型输出（Claude Haiku 4.5），展示有无 Ponytail 时同一个任务的代码差异。例如邮箱验证从 75 行降到 3 行，React 倒计时从 267 行降到 9 行。

### `hooks/` — 生命周期钩子

Node.js 脚本，在 AI 代理会话的关键时刻被调用：

| 文件                       | 触发时机       | 功能                                                   |
| -------------------------- | -------------- | ------------------------------------------------------ |
| `ponytail-activate.js`     | 会话启动       | 根据配置/环境变量激活对应强度模式                      |
| `ponytail-mode-tracker.js` | 每次用户输入   | 检测 `/ponytail` 命令并切换模式                        |
| `ponytail-config.js`       | 被其他脚本引用 | 读写配置（环境变量 `PONYTAIL_DEFAULT_MODE`、配置文件） |
| `ponytail-instructions.js` | 被其他脚本引用 | 构建注入到会话中的规则文本                             |
| `ponytail-runtime.js`      | 被其他脚本引用 | 运行时工具函数                                         |
| `ponytail-statusline.*`    | 终端状态栏     | 显示当前 Ponytail 模式状态                             |
| `hooks.json`               | Claude Code    | 声明 SessionStart 和 UserPromptSubmit 钩子             |
| `copilot-hooks.json`       | Copilot CLI    | 声明 sessionStart 和 userPromptSubmitted 钩子          |

### `pi-extension/` — pi 代理扩展

为 [pi](https://github.com/nicholasgasior/pi) 代理框架提供的扩展，入口 `index.js` 实现了指令注入和 `/ponytail` 命令注册。包含单元测试。

### `scripts/` — 开发辅助脚本

| 脚本                       | 功能                                                                                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check-rule-copies.js`     | 确保 `.cursor/rules/`、`.windsurf/rules/`、`.clinerules/`、`.github/copilot-instructions.md`、`.kiro/steering/` 中的规则副本与 `AGENTS.md` 保持同步 |
| `build-openclaw-skills.js` | 从 `skills/` 目录生成 OpenClaw/ClawHub 格式的技能包（`.openclaw/skills/`）                                                                          |

### `skills/` — 核心技能（可移植）

这是 Ponytail 的**行为核心**。每个子目录包含一个 `SKILL.md` 文件，定义了在特定场景下 AI 代理应如何表现：

| 技能              | 触发词                                            | 功能                              |
| ----------------- | ------------------------------------------------- | --------------------------------- |
| `ponytail`        | "ponytail"、"be lazy"、"simplest solution"        | 主模式：强制最简方案              |
| `ponytail-review` | "review for over-engineering"、"/ponytail-review" | 审查 diff，一行一个发现           |
| `ponytail-audit`  | "audit this codebase"、"/ponytail-audit"          | 全仓库扫描，按影响排序            |
| `ponytail-debt`   | "ponytail debt"、"/ponytail-debt"                 | 收集 `ponytail:` 注释生成债务台账 |
| `ponytail-help`   | "ponytail help"、"/ponytail-help"                 | 快速参考卡片                      |

### `tests/` — 测试套件

使用 Node.js 内置测试运行器 (`node --test`)，覆盖：

- 行为一致性（确保规则在各模式下正确应用）
- 命令解析（`/ponytail ultra` 等命令的解析逻辑）
- 各平台插件/钩子的正确性
- OpenClaw 技能包与源文件的一致性
- Windows 和 Unix 平台的钩子兼容性

---

## 四、Ponytail 的三种强度等级

| 等级      | 行为                                                      |
| --------- | --------------------------------------------------------- |
| **lite**  | 按要求构建，但用一行指出更懒的替代方案，由用户选择        |
| **full**  | （默认）强制执行决策阶梯，标准库优先，最短 diff，最短解释 |
| **ultra** | YAGNI 极端主义者，先删后加，用一行代码挑战需求本身        |

---

## 五、关键设计原则

1. **懒 ≠ 不负责**：输入验证、错误处理、安全措施、无障碍访问永远不会被简化掉
2. **标记捷径**：每个刻意简化的代码都用 `ponytail:` 注释标记，说明天花板和升级路径
3. **适配器薄、核心厚**：技能定义（`skills/`）是可移植的，各平台适配层尽量薄
4. **可复现**：所有基准测试数据、配置、结果都开源，任何人都可以复现

---

## 六、一句话总结

> **Ponytail 是一个跨 AI 代理的技能插件，通过注入一个"懒惰资深开发者"的行为规则集，强制 AI 写出最简、最短、最必要的代码——减少 80-94% 的代码量，同时不牺牲安全性、正确性和可维护性。**
