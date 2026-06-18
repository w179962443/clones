# open-notebook Project Overview

> Source: https://github.com/lfnovo/open-notebook
> Cloned: 2026-06-18
> v1.9.0

---

## What is this project?

**open-notebook** -- An open source implementation of a research assistant, inspired by Google Notebook LM

### README Summary

```
<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/lfnovo/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    An open source, privacy-focused alternative to Google's Notebook LM!
    <br /><strong>Join our <a href="https://discord.gg/37XJPXfz2w">Discord server</a> for help, to share workflow ideas, and suggest features!</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>Checkout our website »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Get Started</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 User Guide</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Features</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Deploy</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="lfnovo%2Fopen-notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

... (see full README.md)
```

### Tech Stack

- **Project type**: Python, C/C++/Make, Docker, Docker Compose
- **Files**: 481 | **Directories**: 93

## Directory Tree

```
open-notebook/
|-- .github/
|   |-- ISSUE_TEMPLATE/
|   |   |-- bug_report.yml
|   |   |-- config.yml
|   |   |-- feature_request.yml
|   |   +-- installation_issue.yml
|   |-- workflows/
|   |   |-- build-and-release.yml
|   |   |-- build-dev.yml
|   |   +-- test.yml
|   +-- pull_request_template.md
|-- api/
|   |-- routers/
|   |   |-- __init__.py
|   |   |-- auth.py
|   |   |-- chat.py
|   |   |-- commands.py
|   |   |-- config.py
|   |   |-- context.py
|   |   |-- credentials.py
|   |   |-- embedding_rebuild.py
|   |   |-- embedding.py
|   |   |-- episode_profiles.py
|   |   |-- insights.py
|   |   |-- languages.py
|   |   |-- models.py
|   |   |-- notebooks.py
|   |   |-- notes.py
|   |   |-- podcasts.py
|   |   |-- search.py
|   |   |-- settings.py
|   |   |-- source_chat.py
|   |   |-- sources.py
|   |   |-- speaker_profiles.py
|   |   +-- transformations.py
|   |-- __init__.py
|   |-- auth.py
|   |-- chat_service.py
|   |-- CLAUDE.md
|   |-- client.py
|   |-- command_service.py
|   |-- context_service.py
|   |-- credentials_service.py
|   |-- embedding_service.py
|   |-- episode_profiles_service.py
|   |-- insights_service.py
|   |-- main.py
|   |-- models_service.py
|   |-- models.py
|   |-- notebook_service.py
|   |-- notes_service.py
|   |-- podcast_api_service.py
|   |-- podcast_service.py
|   |-- search_service.py
|   |-- settings_service.py
|   |-- sources_service.py
|   +-- transformations_service.py
|-- commands/
|   |-- __init__.py
|   |-- CLAUDE.md
|   |-- embedding_commands.py
|   |-- example_commands.py
|   |-- podcast_commands.py
|   +-- source_commands.py
|-- docs/
|   |-- 0-START-HERE/
|   |   |-- index.md
|   |   |-- quick-start-cloud.md
|   |   |-- quick-start-external-ollama.md
|   |   |-- quick-start-local.md
|   |   +-- quick-start-openai.md
|   |-- 1-INSTALLATION/
|   |   |-- docker-compose.md
|   |   |-- from-source.md
|   |   |-- index.md
|   |   |-- single-container.md
|   |   +-- windows-native.md
|   |-- 2-CORE-CONCEPTS/
|   |   |-- ai-context-rag.md
|   |   |-- chat-vs-transformations.md
|   |   |-- index.md
|   |   |-- notebooks-sources-notes.md
|   |   +-- podcasts-explained.md
|   |-- 3-USER-GUIDE/
|   |   |-- adding-sources.md
|   |   |-- api-configuration.md
|   |   |-- chat-effectively.md
|   |   |-- citations.md
|   |   |-- creating-podcasts.md
|   |   |-- index.md
|   |   |-- interface-overview.md
|   |   |-- search.md
|   |   |-- transformations.md
|   |   +-- working-with-notes.md
|   |-- 4-AI-PROVIDERS/
|   |   +-- index.md
|   |-- 5-CONFIGURATION/
|   |   |-- advanced.md
|   |   |-- ai-providers.md
|   |   |-- database.md
|   |   |-- environment-reference.md
|   |   |-- index.md
|   |   |-- local-stt.md
|   |   |-- local-tts.md
|   |   |-- mcp-integration.md
|   |   |-- ollama.md
|   |   |-- openai-compatible.md
|   |   |-- reverse-proxy.md
|   |   +-- security.md
|   |-- 6-TROUBLESHOOTING/
|   |   |-- ai-chat-issues.md
|   |   |-- connection-issues.md
|   |   |-- faq.md
|   |   |-- index.md
|   |   +-- quick-fixes.md
|   |-- 7-DEVELOPMENT/
|   |   |-- api-reference.md
|   |   |-- architecture.md
|   |   |-- change-playbooks.md
|   |   |-- code-standards.md
|   |   |-- contributing.md
|   |   |-- design-principles.md
|   |   |-- development-setup.md
|   |   |-- index.md
|   |   |-- maintainer-guide.md
|   |   |-- quick-start.md
|   |   |-- security.md
|   |   +-- testing.md
|   |-- assets/
|   |   |-- asset_list.png
|   |   +-- hero.svg
|   |-- index.md
|   +-- SECURITY_REVIEW.md
|-- examples/
|   |-- docker-compose-dev.yml
|   |-- docker-compose-full-local.yml
|   |-- docker-compose-ollama.yml
|   |-- docker-compose-single.yml
|   |-- docker-compose-speaches.yml
|   +-- README.md
|-- frontend/
|   |-- public/
|   |   |-- file.svg
|   |   |-- globe.svg
|   |   |-- logo.svg
|   |   |-- next.svg
|   |   |-- vercel.svg
|   |   +-- window.svg
|   |-- src/
|   |   |-- app/
|   |   |   |-- (auth)/
|   |   |   |   ...
|   |   |   |-- (dashboard)/
|   |   |   |   ...
|   |   |   |-- config/
|   |   |   |   ...
|   |   |   |-- favicon.ico
|   |   |   |-- globals.css
|   |   |   |-- layout.tsx
|   |   |   +-- page.tsx
|   |   |-- components/
|   |   |   |-- auth/
|   |   |   |   ...
|   |   |   |-- common/
|   |   |   |   ...
|   |   |   |-- errors/
|   |   |   |   ...
|   |   |   |-- layout/
|   |   |   |   ...
|   |   |   |-- notebooks/
|   |   |   |   ...
|   |   |   |-- podcasts/
|   |   |   |   ...
|   |   |   |-- providers/
|   |   |   |   ...
|   |   |   |-- search/
|   |   |   |   ...
|   |   |   |-- settings/
|   |   |   |   ...
|   |   |   |-- source/
|   |   |   |   ...
|   |   |   |-- sources/
|   |   |   |   ...
|   |   |   +-- ui/
|   |   |       ...
|   |   |-- lib/
|   |   |   |-- api/
|   |   |   |   ...
|   |   |   |-- hooks/
|   |   |   |   ...
|   |   |   |-- locales/
|   |   |   |   ...
|   |   |   |-- stores/
|   |   |   |   ...
|   |   |   |-- types/
|   |   |   |   ...
|   |   |   |-- utils/
|   |   |   |   ...
|   |   |   |-- config.test.ts
|   |   |   |-- config.ts
|   |   |   |-- i18n-events.ts
|   |   |   |-- i18n.ts
|   |   |   |-- theme-script.ts
|   |   |   +-- utils.ts
|   |   |-- test/
|   |   |   |-- jest-dom.d.ts
|   |   |   +-- setup.ts
|   |   |-- CLAUDE.md
|   |   +-- proxy.ts
|   |-- test-results/
|   |   +-- .last-run.json
|   |-- .gitignore
|   |-- components.json
|   |-- eslint.config.mjs
|   |-- next.config.ts
|   |-- package-lock.json
|   |-- package.json
|   |-- postcss.config.mjs
|   |-- start-server.js
|   |-- tailwind.config.ts
|   |-- tsconfig.json
|   +-- vitest.config.ts
|-- open_notebook/
|   |-- ai/
|   |   |-- assets/
|   |   |   +-- test_speech.mp3
|   |   |-- __init__.py
|   |   |-- CLAUDE.md
|   |   |-- connection_tester.py
|   |   |-- key_provider.py
|   |   |-- model_discovery.py
|   |   |-- models.py
|   |   +-- provision.py
|   |-- database/
|   |   |-- migrations/
|   |   |   |-- 1_down.surrealql
|   |   |   |-- 1.surrealql
|   |   |   |-- 10_down.surrealql
|   |   |   |-- 10.surrealql
|   |   |   |-- 11_down.surrealql
|   |   |   |-- 11.surrealql
|   |   |   |-- 12_down.surrealql
|   |   |   |-- 12.surrealql
|   |   |   |-- 13_down.surrealql
|   |   |   |-- 13.surrealql
|   |   |   |-- 14_down.surrealql
|   |   |   |-- 14.surrealql
|   |   |   |-- 15_down.surrealql
|   |   |   |-- 15.surrealql
|   |   |   |-- 2_down.surrealql
|   |   |   |-- 2.surrealql
|   |   |   |-- 3_down.surrealql
|   |   |   |-- 3.surrealql
|   |   |   |-- 4_down.surrealql
|   |   |   |-- 4.surrealql
|   |   |   |-- 5_down.surrealql
|   |   |   |-- 5.surrealql
|   |   |   |-- 6_down.surrealql
|   |   |   |-- 6.surrealql
|   |   |   |-- 7_down.surrealql
|   |   |   |-- 7.surrealql
|   |   |   |-- 8_down.surrealql
|   |   |   |-- 8.surrealql
|   |   |   |-- 9_down.surrealql
|   |   |   +-- 9.surrealql
|   |   |-- async_migrate.py
|   |   |-- CLAUDE.md
|   |   |-- migrate.py
|   |   +-- repository.py
|   |-- domain/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- CLAUDE.md
|   |   |-- content_settings.py
|   |   |-- credential.py
|   |   |-- notebook.py
|   |   |-- provider_config.py
|   |   +-- transformation.py
|   |-- graphs/
|   |   |-- ask.py
|   |   |-- chat.py
|   |   |-- CLAUDE.md
|   |   |-- prompt.py
|   |   |-- source_chat.py
|   |   |-- source.py
|   |   |-- tools.py
|   |   +-- transformation.py
|   |-- podcasts/
|   |   |-- __init__.py
|   |   |-- CLAUDE.md
|   |   |-- migration.py
|   |   +-- models.py
|   |-- utils/
|   |   |-- __init__.py
|   |   |-- chunking.py
|   |   |-- CLAUDE.md
|   |   |-- context_builder.py
|   |   |-- embedding.py
|   |   |-- encryption.py
|   |   |-- error_classifier.py
|   |   |-- graph_utils.py
|   |   |-- README.md
|   |   |-- text_utils.py
|   |   |-- token_utils.py
|   |   +-- version_utils.py
|   |-- __init__.py
|   |-- CLAUDE.md
|   |-- config.py
|   +-- exceptions.py
|-- prompts/
|   |-- ask/
|   |   |-- entry.jinja
|   |   |-- final_answer.jinja
|   |   +-- query_process.jinja
|   |-- chat/
|   |   +-- system.jinja
|   |-- podcast/
|   |   |-- outline.jinja
|   |   +-- transcript.jinja
|   |-- source_chat/
|   |   +-- system.jinja
|   +-- CLAUDE.md
|-- scripts/
|   |-- export_docs.py
|   |-- README.md
|   +-- wait-for-api.sh
|-- tests/
|   |-- conftest.py
|   |-- README.md
|   |-- test_chunking.py
|   |-- test_credentials_api.py
|   |-- test_domain.py
|   |-- test_embedding_commands.py
|   |-- test_embedding.py
|   |-- test_graphs.py
|   |-- test_models_api.py
|   |-- test_notes_api.py
|   |-- test_podcast_path.py
|   |-- test_search_api.py
|   |-- test_sources_api.py
|   |-- test_url_validation.py
|   +-- test_utils.py
|-- .dockerignore
|-- .env.example
|-- .gitattributes
|-- .gitignore
|-- .python-version
|-- .worktreeinclude
|-- CHANGELOG.md
|-- CLAUDE.md
|-- CODE_OF_CONDUCT.md
|-- CONFIGURATION.md
|-- CONTRIBUTING.md
|-- dev-init.sh
|-- docker-compose.yml
|-- Dockerfile
|-- Dockerfile.single
|-- history.txt
|-- LICENSE
|-- logo.png
|-- MAINTAINER_GUIDE.md
|-- Makefile
|-- mypy.ini
|-- pyproject.toml
|-- README.dev.md
|-- README.md
|-- run_api.py
|-- supervisord.conf
+-- supervisord.single.conf
```

## Root Files

| File | Description |
|------|-------------|
| `.env.example` | Env variable template |
| `.gitignore` | Git ignore rules |
| `CHANGELOG.md` | Changelog |
| `CLAUDE.md` | Claude AI instructions |
| `CODE_OF_CONDUCT.md` |  |
| `CONFIGURATION.md` |  |
| `CONTRIBUTING.md` | Contributing guide |
| `Dockerfile` | Docker image build |
| `Dockerfile.single` |  |
| `LICENSE` | Open source license |
| `MAINTAINER_GUIDE.md` |  |
| `Makefile` | Build automation |
| `README.dev.md` |  |
| `README.md` | Project documentation |
| `dev-init.sh` |  |
| `docker-compose.yml` | Docker Compose config |
| `history.txt` |  |
| `logo.png` |  |
| `mypy.ini` |  |
| `pyproject.toml` | Python project config |
| `run_api.py` |  |
| `supervisord.conf` |  |
| `supervisord.single.conf` |  |
| `uv.lock` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.github/` | GitHub Actions / templates |
| `api/` | API endpoints |
| `commands/` | Command definitions |
| `docs/` | Documentation |
| `examples/` | Examples |
| `frontend/` |  |
| `open_notebook/` |  |
| `prompts/` |  |
| `scripts/` | Scripts / tooling |
| `tests/` | Test files |

---

*Auto-generated by scripts/analyze-repo.mjs*