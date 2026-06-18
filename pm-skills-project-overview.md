# pm-skills Project Overview

> Source: https://github.com/phuryn/pm-skills
> Cloned: 2026-06-18

---

## What is this project?

**pm-skills** -- > 68 PM skills and 42 chained workflows across 9 plugins. Claude Code, Cowork, and more. From discovery to strategy, execution, launch, growth, and shipping AI-built code.

### README Summary

```
![GitHub stars](https://img.shields.io/github/stars/phuryn/pm-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/phuryn/pm-skills/blob/main/LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](https://github.com/phuryn/pm-skills/blob/main/CONTRIBUTING.md)
[![Companion: pm-skills](https://img.shields.io/badge/companion-pm--brain-blue)](https://github.com/phuryn/pm-brain)

# PM Skills Marketplace: The AI Operating System for Better Product Decisions

> 68 PM skills and 42 chained workflows across 9 plugins. Claude Code, Cowork, and more. From discovery to strategy, execution, launch, growth, and shipping AI-built code. 

![PM Skills marketplace: skills, commands, and all 9 plugins at a glance](.docs/images/plugins.png)

Designed for Claude Code and Cowork. Skills compatible with other AI assistants.

## Start Here

New idea? → `/discover`  
Need strategic clarity? → `/strategy`  
Writing a PRD? → `/write-prd`  
Planning a launch? → `/plan-launch`  
Defining metrics? → `/north-star`

If this project helps you, ⭐ the repo.

## Why PM Skills Marketplace?

Generic AI gives you text. PM Skills Marketplace gives you structure.

Each skill encodes a proven PM framework — discovery, assumption mapping, prioritization, strategy — and walks you through it step by step. You get the rigor of Teresa Torres, Marty Cagan, and Alberto Savoia built into your daily workflow, not sitting on a bookshelf.

The result: better product decisions, not just faster documents.

## How It Works (Skills, Commands, Plugins)

![Example prompts: a skill and two commands (/write-prd, /ship-check) in action](.docs/images/examples.png)

**Skills** are the building blocks of the marketplace. Each skill gives Claude domain knowledge, analytical frameworks, or a guided workflow for a specific PM task. Some skills also work as reusable foundations that multiple commands share. 

Skills are loaded automatically when relevant to the conversation — no explicit invocation needed. If needed (e.g., prioritizing skills over general knowledge), you can **force loading skills** with `/plugin-name:skill-name` or `/skill-name` (Claude will add the prefix).

**Commands** are user-triggered workflows invoked with `/command-name`. They chain one or more skills into an end-to-end process. For example, `/discover` chains four skills together: brainstorm-ideas → identify-assumptions → prioritize-assumptions → brainstorm-experiments.
... (see full README.md)
```

### Tech Stack

- **Project type**: Unknown
- **Files**: 142 | **Directories**: 107

## Directory Tree

```
pm-skills/
|-- .claude-plugin/
|   +-- marketplace.json
|-- .docs/
|   +-- images/
|       |-- add-marketplace.webp
|       |-- examples.png
|       |-- plugins.png
|       |-- pm-brain-pm-skills.webp
|       +-- pm-skills-install.gif (4.7MB)
|-- pm-ai-shipping/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- derive-tests.md
|   |   |-- document-app.md
|   |   |-- performance-audit-static.md
|   |   |-- security-audit-static.md
|   |   +-- ship-check.md
|   |-- skills/
|   |   |-- intended-vs-implemented/
|   |   |   +-- SKILL.md
|   |   +-- shipping-artifacts/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-data-analytics/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- analyze-cohorts.md
|   |   |-- analyze-test.md
|   |   +-- write-query.md
|   |-- skills/
|   |   |-- ab-test-analysis/
|   |   |   +-- SKILL.md
|   |   |-- cohort-analysis/
|   |   |   +-- SKILL.md
|   |   +-- sql-queries/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-execution/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- generate-data.md
|   |   |-- meeting-notes.md
|   |   |-- plan-okrs.md
|   |   |-- pre-mortem.md
|   |   |-- red-team-prd.md
|   |   |-- sprint.md
|   |   |-- stakeholder-map.md
|   |   |-- test-scenarios.md
|   |   |-- transform-roadmap.md
|   |   |-- write-prd.md
|   |   +-- write-stories.md
|   |-- skills/
|   |   |-- brainstorm-okrs/
|   |   |   +-- SKILL.md
|   |   |-- create-prd/
|   |   |   +-- SKILL.md
|   |   |-- dummy-dataset/
|   |   |   +-- SKILL.md
|   |   |-- job-stories/
|   |   |   +-- SKILL.md
|   |   |-- outcome-roadmap/
|   |   |   +-- SKILL.md
|   |   |-- pre-mortem/
|   |   |   +-- SKILL.md
|   |   |-- prioritization-frameworks/
|   |   |   +-- SKILL.md
|   |   |-- release-notes/
|   |   |   +-- SKILL.md
|   |   |-- retro/
|   |   |   +-- SKILL.md
|   |   |-- sprint-plan/
|   |   |   +-- SKILL.md
|   |   |-- stakeholder-map/
|   |   |   +-- SKILL.md
|   |   |-- strategy-red-team/
|   |   |   +-- SKILL.md
|   |   |-- summarize-meeting/
|   |   |   +-- SKILL.md
|   |   |-- test-scenarios/
|   |   |   +-- SKILL.md
|   |   |-- user-stories/
|   |   |   +-- SKILL.md
|   |   +-- wwas/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-go-to-market/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- battlecard.md
|   |   |-- growth-strategy.md
|   |   +-- plan-launch.md
|   |-- skills/
|   |   |-- beachhead-segment/
|   |   |   +-- SKILL.md
|   |   |-- competitive-battlecard/
|   |   |   +-- SKILL.md
|   |   |-- growth-loops/
|   |   |   +-- SKILL.md
|   |   |-- gtm-motions/
|   |   |   +-- SKILL.md
|   |   |-- gtm-strategy/
|   |   |   +-- SKILL.md
|   |   +-- ideal-customer-profile/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-market-research/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- analyze-feedback.md
|   |   |-- competitive-analysis.md
|   |   +-- research-users.md
|   |-- skills/
|   |   |-- competitor-analysis/
|   |   |   +-- SKILL.md
|   |   |-- customer-journey-map/
|   |   |   +-- SKILL.md
|   |   |-- market-segments/
|   |   |   +-- SKILL.md
|   |   |-- market-sizing/
|   |   |   +-- SKILL.md
|   |   |-- sentiment-analysis/
|   |   |   +-- SKILL.md
|   |   |-- user-personas/
|   |   |   +-- SKILL.md
|   |   +-- user-segmentation/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-marketing-growth/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- market-product.md
|   |   +-- north-star.md
|   |-- skills/
|   |   |-- marketing-ideas/
|   |   |   +-- SKILL.md
|   |   |-- north-star-metric/
|   |   |   +-- SKILL.md
|   |   |-- positioning-ideas/
|   |   |   +-- SKILL.md
|   |   |-- product-name/
|   |   |   +-- SKILL.md
|   |   +-- value-prop-statements/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-product-discovery/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- brainstorm.md
|   |   |-- discover.md
|   |   |-- interview.md
|   |   |-- setup-metrics.md
|   |   +-- triage-requests.md
|   |-- skills/
|   |   |-- analyze-feature-requests/
|   |   |   +-- SKILL.md
|   |   |-- brainstorm-experiments-existing/
|   |   |   +-- SKILL.md
|   |   |-- brainstorm-experiments-new/
|   |   |   +-- SKILL.md
|   |   |-- brainstorm-ideas-existing/
|   |   |   +-- SKILL.md
|   |   |-- brainstorm-ideas-new/
|   |   |   +-- SKILL.md
|   |   |-- identify-assumptions-existing/
|   |   |   +-- SKILL.md
|   |   |-- identify-assumptions-new/
|   |   |   +-- SKILL.md
|   |   |-- interview-script/
|   |   |   +-- SKILL.md
|   |   |-- metrics-dashboard/
|   |   |   +-- SKILL.md
|   |   |-- opportunity-solution-tree/
|   |   |   +-- SKILL.md
|   |   |-- prioritize-assumptions/
|   |   |   +-- SKILL.md
|   |   |-- prioritize-features/
|   |   |   +-- SKILL.md
|   |   +-- summarize-interview/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-product-strategy/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- business-model.md
|   |   |-- market-scan.md
|   |   |-- pricing.md
|   |   |-- strategy.md
|   |   +-- value-proposition.md
|   |-- skills/
|   |   |-- ansoff-matrix/
|   |   |   +-- SKILL.md
|   |   |-- business-model/
|   |   |   +-- SKILL.md
|   |   |-- lean-canvas/
|   |   |   +-- SKILL.md
|   |   |-- monetization-strategy/
|   |   |   +-- SKILL.md
|   |   |-- pestle-analysis/
|   |   |   +-- SKILL.md
|   |   |-- porters-five-forces/
|   |   |   +-- SKILL.md
|   |   |-- pricing-strategy/
|   |   |   +-- SKILL.md
|   |   |-- product-strategy/
|   |   |   +-- SKILL.md
|   |   |-- product-vision/
|   |   |   +-- SKILL.md
|   |   |-- startup-canvas/
|   |   |   +-- SKILL.md
|   |   |-- swot-analysis/
|   |   |   +-- SKILL.md
|   |   +-- value-proposition/
|   |       +-- SKILL.md
|   +-- README.md
|-- pm-toolkit/
|   |-- .claude-plugin/
|   |   +-- plugin.json
|   |-- commands/
|   |   |-- draft-nda.md
|   |   |-- privacy-policy.md
|   |   |-- proofread.md
|   |   |-- review-resume.md
|   |   +-- tailor-resume.md
|   |-- skills/
|   |   |-- draft-nda/
|   |   |   +-- SKILL.md
|   |   |-- grammar-check/
|   |   |   +-- SKILL.md
|   |   |-- privacy-policy/
|   |   |   +-- SKILL.md
|   |   +-- review-resume/
|   |       +-- SKILL.md
|   +-- README.md
|-- .gitattributes
|-- .gitignore
|-- AGENTS.md
|-- CLAUDE.md
|-- CONTRIBUTING.md
|-- LICENSE
|-- README.md
+-- validate_plugins.py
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
| `validate_plugins.py` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.claude-plugin/` |  |
| `.docs/` |  |
| `pm-ai-shipping/` |  |
| `pm-data-analytics/` |  |
| `pm-execution/` |  |
| `pm-go-to-market/` |  |
| `pm-market-research/` |  |
| `pm-marketing-growth/` |  |
| `pm-product-discovery/` |  |
| `pm-product-strategy/` |  |
| `pm-toolkit/` |  |

---

*Auto-generated by scripts/analyze-repo.mjs*