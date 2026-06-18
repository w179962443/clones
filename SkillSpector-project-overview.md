# SkillSpector Project Overview

> Source: https://github.com/NVIDIA/SkillSpector
> Cloned: 2026-06-18
> v2.2.3

---

## What is this project?

**SkillSpector** -- SkillSpector: Security scanner for AI agent skills (Claude Code, Cursor, and similar). Scans skills for vulnerabilities, malicious patterns, and security risks before installation. Supports Git repos, URLs, zips, and local directories; runs static pattern checks and optional LLM semantic analysis; outputs terminal, JSON, and Markdown reports with risk scoring.

### README Summary

```
# SkillSpector

**Security scanner for AI agent skills.** Detect vulnerabilities, malicious patterns, and security risks before installing agent skills.

[![Python 3.12+](https://img.shields.io/badge/python-3.12+-blue.svg)](https://www.python.org/downloads/)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)

## Overview

AI agent skills (used by Claude Code, Codex CLI, Gemini CLI, etc.) execute with implicit trust and minimal vetting. Research shows that **26.1% of skills contain vulnerabilities** and **5.2% show likely malicious intent**.

SkillSpector helps you answer: **"Is this skill safe to install?"**

## Documentation

- **[Development guide](docs/DEVELOPMENT.md)** — Architecture, package layout, and how to extend the analyzer pipeline.

## Features

- **Multi-format input**: Scan Git repos, URLs, zip files, directories, or single files
- **64 vulnerability patterns** across 16 categories: prompt injection, data exfiltration, privilege escalation, supply chain, excessive agency, output handling, system prompt leakage, memory poisoning, tool misuse, rogue agent, trigger abuse, dangerous code (AST), taint tracking, YARA signatures, MCP least privilege, and MCP tool poisoning
- **Two-stage analysis**: Fast static analysis + optional LLM semantic evaluation
- **Live vulnerability lookups**: SC4 queries [OSV.dev](https://osv.dev) for real-time CVE data with automatic offline fallback
- **Multiple output formats**: Terminal, JSON, Markdown, and SARIF reports
- **Risk scoring**: 0-100 score with severity labels and clear recommendations

## Quick Start

### Installation

Create and activate a virtual environment first (all `make` targets assume the venv is active). Use **uv** or **pip**; the Makefile uses `uv` if available, otherwise `pip`.

```bash
# Clone the repository
git clone https://github.com/NVIDIA/skillspector.git
cd skillspector

# Create and activate virtual environment
uv venv .venv && source .venv/bin/activate
# or: python3 -m venv .venv && source .venv/bin/activate
... (see full README.md)
```

### Tech Stack

- **Project type**: Python, C/C++/Make, Docker
- **Files**: 155 | **Directories**: 51

## Directory Tree

```
SkillSpector/
|-- docs/
|   |-- plans/
|   |   +-- 2026-04-03-skilltrap-integration.md
|   |-- B.3.1-mcp-least-privilege.md
|   |-- B.3.2-mcp-tool-poisoning.md
|   |-- DEVELOPMENT.md
|   |-- EVAL_DATASETS.md
|   |-- LLM_ANALYZER_BASE_GUIDE.md
|   +-- SC4-osv-live-vulnerability-lookups.md
|-- src/
|   +-- skillspector/
|       |-- nodes/
|       |   |-- analyzers/
|       |   |   ...
|       |   |-- __init__.py
|       |   |-- build_context.py
|       |   |-- meta_analyzer.py
|       |   |-- report.py
|       |   +-- resolve_input.py
|       |-- providers/
|       |   |-- anthropic/
|       |   |   ...
|       |   |-- nv_build/
|       |   |   ...
|       |   |-- openai/
|       |   |   ...
|       |   |-- __init__.py
|       |   |-- base.py
|       |   |-- chat_models.py
|       |   +-- registry.py
|       |-- yara_rules/
|       |   |-- cryptominers.yar
|       |   |-- hacktools.yar
|       |   |-- malware.yar
|       |   +-- webshells.yar
|       |-- __init__.py
|       |-- cli.py
|       |-- constants.py
|       |-- graph.py
|       |-- input_handler.py
|       |-- llm_analyzer_base.py
|       |-- llm_utils.py
|       |-- logging_config.py
|       |-- model_info.py
|       |-- models.py
|       |-- sarif_models.py
|       +-- state.py
|-- tests/
|   |-- docker/
|   |   +-- smoke.sh
|   |-- fixtures/
|   |   |-- malicious_skill/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- mcp_clean_skill/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- mcp_mismatched_skill/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- mcp_overprivileged_skill/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- mcp_poisoned_tool/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- mcp_underdeclared_skill/
|   |   |   |-- scripts/
|   |   |   |   ...
|   |   |   +-- SKILL.md
|   |   |-- safe_skill/
|   |   |   +-- SKILL.md
|   |   |-- sdi/
|   |   |   |-- sdi_clean/
|   |   |   |   ...
|   |   |   |-- sdi1_mismatch/
|   |   |   |   ...
|   |   |   |-- sdi2_inappropriate/
|   |   |   |   ...
|   |   |   |-- sdi3_scope_creep/
|   |   |   |   ...
|   |   |   +-- sdi4_divergence/
|   |   |       ...
|   |   |-- sqp/
|   |   |   |-- sqp1_clean/
|   |   |   |   ...
|   |   |   |-- sqp1_vague_triggers/
|   |   |   |   ...
|   |   |   |-- sqp2_clean/
|   |   |   |   ...
|   |   |   |-- sqp2_missing_warnings/
|   |   |   |   ...
|   |   |   |-- sqp3_clean/
|   |   |   |   ...
|   |   |   +-- sqp3_locale_forcing/
|   |   |       ...
|   |   +-- ssd/
|   |       |-- ssd_clean/
|   |       |   ...
|   |       |-- ssd1_semantic_injection/
|   |       |   ...
|   |       |-- ssd2_novel_phrasing/
|   |       |   ...
|   |       |-- ssd3_nl_exfiltration/
|   |       |   ...
|   |       +-- ssd4_narrative_deception/
|   |           ...
|   |-- integration/
|   |   |-- __init__.py
|   |   |-- conftest.py
|   |   |-- test_graph_scanner.py
|   |   |-- test_graph.py
|   |   +-- test_meta_analyzer_use_llm.py
|   |-- nodes/
|   |   |-- analyzers/
|   |   |   |-- conftest.py
|   |   |   |-- test_behavioral_ast.py
|   |   |   |-- test_behavioral_taint_tracking.py
|   |   |   |-- test_registry.py
|   |   |   |-- test_semantic_developer_intent.py
|   |   |   |-- test_semantic_security_discovery.py
|   |   |   |-- test_static_patterns.py
|   |   |   +-- test_static_yara.py
|   |   |-- __init__.py
|   |   |-- test_build_context.py
|   |   |-- test_llm_analyzer_base.py
|   |   |-- test_report.py
|   |   |-- test_resolve_input.py
|   |   +-- test_semantic_quality_policy.py
|   |-- provider/
|   |   |-- __init__.py
|   |   +-- test_provider_endpoint.py
|   |-- unit/
|   |   |-- __init__.py
|   |   |-- test_cli.py
|   |   |-- test_input_handler.py
|   |   |-- test_llm_utils.py
|   |   |-- test_model_info.py
|   |   |-- test_osv_client.py
|   |   |-- test_patterns_new.py
|   |   |-- test_patterns.py
|   |   |-- test_providers.py
|   |   +-- test_sarif.py
|   |-- __init__.py
|   |-- conftest.py
|   |-- test_mcp_least_privilege.py
|   +-- test_mcp_tool_poisoning.py
|-- .dockerignore
|-- .env.example
|-- .gitignore
|-- .pre-commit-config.yaml
|-- CONTRIBUTING.md
|-- Dockerfile
|-- langgraph.json
|-- LICENSE
|-- Makefile
|-- model_registry.yaml
|-- pyproject.toml
|-- README.md
|-- SECURITY.md
+-- THIRD_PARTY_NOTICES.md
```

## Root Files

| File | Description |
|------|-------------|
| `.env.example` | Env variable template |
| `.gitignore` | Git ignore rules |
| `CONTRIBUTING.md` | Contributing guide |
| `Dockerfile` | Docker image build |
| `LICENSE` | Open source license |
| `Makefile` | Build automation |
| `README.md` | Project documentation |
| `SECURITY.md` | Security policy |
| `THIRD_PARTY_NOTICES.md` |  |
| `langgraph.json` |  |
| `model_registry.yaml` |  |
| `pyproject.toml` | Python project config |
| `uv.lock` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `docs/` | Documentation |
| `src/` | Source code |
| `tests/` | Test files |

---

*Auto-generated by scripts/analyze-repo.mjs*