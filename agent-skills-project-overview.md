# agent-skills Project Overview

> Source: https://github.com/addyosmani/agent-skills
> Cloned: 2026-06-18

---

## What is this project?

**agent-skills** -- **Production-grade engineering skills for AI coding agents.**

### README Summary

```
# Agent Skills

**Production-grade engineering skills for AI coding agents.**

Skills encode the workflows, quality gates, and best practices that senior engineers use when building software. These ones are packaged so AI agents follow them consistently across every phase of development.

![Addy's Agent Skills](https://addyosmani.com/assets/images/addys-agent-skills.jpg)

```
  DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
 ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
 │ Idea │ ───▶ │ Spec │ ───▶ │ Code │ ───▶ │ Test │ ───▶ │  QA  │ ───▶ │  Go  │
 │Refine│      │  PRD │      │ Impl │      │Debug │      │ Gate │      │ Live │
 └──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
  /spec          /plan          /build        /test         /review       /ship
```

---

## Commands

7 slash commands that map to the development lifecycle. Each one activates the right skills automatically.

| What you're doing | Command | Key principle |
|-------------------|---------|---------------|
| Define what to build | `/spec` | Spec before code |
| Plan how to build it | `/plan` | Small, atomic tasks |
| Build incrementally | `/build` | One slice at a time |
| Prove it works | `/test` | Tests are proof |
| Review before merge | `/review` | Improve code health |
| Simplify the code | `/code-simplify` | Clarity over cleverness |
| Ship to production | `/ship` | Faster is safer |

Want fewer manual steps once the spec exists? **`/build auto`** generates the plan and implements every task in a single approved pass — you approve the plan once, then it runs autonomously. It removes the human stepping *between* tasks, not the verification: every task is still test-driven and committed individually, and it pauses on failures or risky steps.

Skills also activate automatically based on what you're doing — designing an API triggers `api-and-interface-design`, building UI triggers `frontend-ui-engineering`, and so on.

---

## Quick Start
... (see full README.md)
```

### Tech Stack

- **Project type**: Unknown
- **Files**: 91 | **Directories**: 40

## Directory Tree

```
agent-skills/
|-- .claude/
|   +-- commands/
|       |-- build.md
|       |-- code-simplify.md
|       |-- plan.md
|       |-- review.md
|       |-- ship.md
|       |-- spec.md
|       |-- test.md
|       +-- webperf.md
|-- .claude-plugin/
|   |-- marketplace.json
|   +-- plugin.json
|-- .gemini/
|   +-- commands/
|       |-- build.toml
|       |-- code-simplify.toml
|       |-- planning.toml
|       |-- review.toml
|       |-- ship.toml
|       |-- spec.toml
|       |-- test.toml
|       +-- webperf.toml
|-- .github/
|   +-- workflows/
|       +-- test-plugin-install.yml
|-- .opencode/
|   +-- skills
|-- agents/
|   |-- code-reviewer.md
|   |-- security-auditor.md
|   |-- test-engineer.md
|   +-- web-performance-auditor.md
|-- commands/
|   |-- build.toml
|   |-- code-simplify.toml
|   |-- planning.toml
|   |-- review.toml
|   |-- ship.toml
|   |-- spec.toml
|   |-- test.toml
|   +-- webperf.toml
|-- docs/
|   |-- agents.md
|   |-- antigravity-setup.md
|   |-- copilot-setup.md
|   |-- cursor-setup.md
|   |-- gemini-cli-setup.md
|   |-- getting-started.md
|   |-- opencode-setup.md
|   |-- skill-anatomy.md
|   +-- windsurf-setup.md
|-- hooks/
|   |-- hooks.json
|   |-- sdd-cache-post.sh
|   |-- sdd-cache-pre.sh
|   |-- SDD-CACHE.md
|   |-- session-start-test.sh
|   |-- session-start.sh
|   |-- simplify-ignore-test.sh
|   |-- SIMPLIFY-IGNORE.md
|   +-- simplify-ignore.sh
|-- references/
|   |-- accessibility-checklist.md
|   |-- orchestration-patterns.md
|   |-- performance-checklist.md
|   |-- security-checklist.md
|   +-- testing-patterns.md
|-- scripts/
|   +-- validate-skills.js
|-- skills/
|   |-- api-and-interface-design/
|   |   +-- SKILL.md
|   |-- browser-testing-with-devtools/
|   |   +-- SKILL.md
|   |-- ci-cd-and-automation/
|   |   +-- SKILL.md
|   |-- code-review-and-quality/
|   |   +-- SKILL.md
|   |-- code-simplification/
|   |   +-- SKILL.md
|   |-- context-engineering/
|   |   +-- SKILL.md
|   |-- debugging-and-error-recovery/
|   |   +-- SKILL.md
|   |-- deprecation-and-migration/
|   |   +-- SKILL.md
|   |-- documentation-and-adrs/
|   |   +-- SKILL.md
|   |-- doubt-driven-development/
|   |   +-- SKILL.md
|   |-- frontend-ui-engineering/
|   |   +-- SKILL.md
|   |-- git-workflow-and-versioning/
|   |   +-- SKILL.md
|   |-- idea-refine/
|   |   |-- scripts/
|   |   |   +-- idea-refine.sh
|   |   |-- examples.md
|   |   |-- frameworks.md
|   |   |-- refinement-criteria.md
|   |   +-- SKILL.md
|   |-- incremental-implementation/
|   |   +-- SKILL.md
|   |-- interview-me/
|   |   +-- SKILL.md
|   |-- observability-and-instrumentation/
|   |   +-- SKILL.md
|   |-- performance-optimization/
|   |   +-- SKILL.md
|   |-- planning-and-task-breakdown/
|   |   +-- SKILL.md
|   |-- security-and-hardening/
|   |   +-- SKILL.md
|   |-- shipping-and-launch/
|   |   +-- SKILL.md
|   |-- source-driven-development/
|   |   +-- SKILL.md
|   |-- spec-driven-development/
|   |   +-- SKILL.md
|   |-- test-driven-development/
|   |   +-- SKILL.md
|   +-- using-agent-skills/
|       +-- SKILL.md
|-- .gitignore
|-- AGENTS.md
|-- CLAUDE.md
|-- CONTRIBUTING.md
|-- LICENSE
|-- plugin.json
+-- README.md
```

## Root Files

| File | Description |
|------|-------------|
| `.gitignore` | Git ignore rules |
| `AGENTS.md` | AI agent instructions |
| `CLAUDE.md` | Claude AI instructions |
| `CONTRIBUTING.md` | Contributing guide |
| `LICENSE` | Open source license |
| `README.md` | Project documentation |
| `plugin.json` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.claude/` |  |
| `.claude-plugin/` |  |
| `.gemini/` |  |
| `.github/` | GitHub Actions / templates |
| `.opencode/` |  |
| `agents/` |  |
| `commands/` | Command definitions |
| `docs/` | Documentation |
| `hooks/` | Hooks / lifecycle functions |
| `references/` |  |
| `scripts/` | Scripts / tooling |
| `skills/` |  |

---

*Auto-generated by scripts/analyze-repo.mjs*