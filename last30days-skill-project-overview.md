# last30days-skill Project Overview

> Source: https://github.com/mvanhorn/last30days-skill
> Cloned: 2026-06-18
> v3.3.2

---

## What is this project?

**last30days-skill** -- Multi-source last-30-days research skill

### README Summary

```
# /last30days

<p align="center">
  <a href="https://github.com/mvanhorn/last30days-skill">
    <img src="https://img.shields.io/badge/%231-Repository%20Of%20The%20Day-6f42c1?style=for-the-badge&logo=github&label=GITHUB%20TRENDING" alt="GitHub Trending #1 Repository Of The Day" />
  </a>
  <br/>
  <a href="https://trendshift.io/repositories/21997" target="_blank">
    <img src="https://trendshift.io/api/badge/repositories/21997" alt="mvanhorn/last30days-skill | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/>
  </a>
</p>

**An AI agent-led search engine scored by upvotes, likes, and real money - not editors.**

This README tracks the current v3 pipeline. The runtime skill spec lives in [skills/last30days/SKILL.md](skills/last30days/SKILL.md), which is the source of truth for the latest command and setup behavior.

**Claude Code (recommended — auto-updates via marketplace):**
```
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days
```

**Codex, Cursor, Copilot, Gemini CLI, or any of 50+ [Agent Skills](https://agentskills.io) hosts:**
```
npx skills add mvanhorn/last30days-skill -g
```
(`-g` installs globally for your user, available across all projects. Drop it to scope per-project.)

More install options (claude.ai web, OpenClaw, manual) in the [Install](#install) section below.

Zero config. Reddit, HN, Polymarket, and GitHub work immediately. Run it once and the setup wizard unlocks X, YouTube, TikTok, and more in 30 seconds.

---

Reddit upvotes. X likes. YouTube transcripts. TikTok engagement. Polymarket odds backed by real money and insider information. That's millions of people voting with their attention and their wallets every day. /last30days searches all of it in parallel, scores it by what real people actually engage with, and an AI agent judge synthesizes it into one brief.

Google aggregates editors. /last30days searches people.

You can't get this search anywhere else because no single AI has access to all of it. Google search doesn't touch Reddit comments or X posts. ChatGPT has a deal with Reddit but can't search X or TikTok. Gemini has YouTube but not Reddit. Claude has none of them natively. Each platform is a walled garden with its own API, its own tokens, its own auth. But you can bring your own keys and browser sessions, and suddenly an AI agent can search all of them at once, score them against each other, and tell you what actually matters.

... (see full README.md)
```

### Tech Stack

- **Project type**: Python
- **Files**: 295 | **Directories**: 39

## Directory Tree

```
last30days-skill/
|-- .agents/
|   +-- plugins/
|       +-- marketplace.json
|-- .claude-plugin/
|   |-- marketplace.json
|   +-- plugin.json
|-- .github/
|   |-- ISSUE_TEMPLATE/
|   |   |-- bug_report.yml
|   |   +-- feature_request.yml
|   |-- workflows/
|   |   |-- release.yml
|   |   |-- scorecard.yml
|   |   |-- security.yml
|   |   |-- validate.yml
|   |   +-- zizmor.yml
|   |-- copilot-instructions.md
|   |-- dependabot.yml
|   +-- PULL_REQUEST_TEMPLATE.md
|-- docs/
|   |-- releases/
|   |   +-- v3.0.9.md
|   |-- solutions/
|   |   |-- architecture/
|   |   |   +-- search-quality-eval-manual-by-default-2026-05-10.md
|   |   |-- integration-issues/
|   |   |   +-- digg-cli-agent-path-setup-wizard.md
|   |   |-- logic-errors/
|   |   |   +-- entity-grounding-full-phrase-false-demotion.md
|   |   +-- workflow-issues/
|   |       +-- release-consistency-test-cascade-2026-05-16.md
|   |-- how-search-works.md
|   |-- pr-credits.md
|   |-- search-quality-eval.md
|   |-- v2.1-launch-copy.md
|   +-- v2.5-launch-tweets.md
|-- fixtures/
|   |-- eval_topics.json
|   |-- models_openai_sample.json
|   |-- models_xai_sample.json
|   |-- openai_sample.json
|   |-- reddit_listing_cards_sample.html
|   |-- reddit_search_rss_sample.xml
|   |-- reddit_shreddit_comments_sample.html
|   |-- reddit_thread_sample.json
|   |-- tiktok_search.json
|   +-- xai_sample.json
|-- hooks/
|   |-- scripts/
|   |   +-- check-config.sh
|   +-- hooks.json
|-- mcp/
|   |-- cmd/
|   |   +-- last30days-pp-mcp/
|   |       +-- main.go
|   |-- internal/
|   |   |-- engine/
|   |   |   |-- vendored/
|   |   |   |   ...
|   |   |   |-- embed.go
|   |   |   |-- extract_test.go
|   |   |   |-- extract.go
|   |   |   |-- run_test.go
|   |   |   +-- run.go
|   |   |-- manifest/
|   |   |   +-- manifest_test.go
|   |   +-- tools/
|   |       |-- research_test.go
|   |       +-- research.go
|   |-- scripts/
|   |   +-- sync-engine.sh
|   |-- .gitignore
|   |-- go.mod
|   |-- go.sum
|   |-- manifest.json
|   +-- README.md
|-- media/
|   +-- pr-assets/
|       +-- gogcli-589-zoom-demo.gif (2.4MB)
|-- skills/
|   +-- last30days/
|       |-- agents/
|       |   +-- openai.yaml
|       |-- assets/
|       |   |-- aging-portrait.jpeg (2.7MB)
|       |   |-- claude-code-rap.mp3 (2.2MB)
|       |   |-- dog-as-human.png (2.3MB)
|       |   |-- dog-original.jpeg (3.8MB)
|       |   +-- swimmom-mockup.jpeg (2.6MB)
|       |-- references/
|       |   +-- save-html-brief.md
|       |-- scripts/
|       |   |-- lib/
|       |   |   ...
|       |   |-- briefing.py
|       |   |-- build-skill.sh
|       |   |-- compare.sh
|       |   |-- evaluate_search_quality.py
|       |   |-- last30days.py
|       |   |-- setup-keychain.sh
|       |   |-- setup-pass.sh
|       |   |-- store.py
|       |   |-- test_device_auth.py
|       |   |-- test-v1-vs-v2.sh
|       |   |-- verify_v3.py
|       |   +-- watchlist.py
|       |-- .skillignore
|       +-- SKILL.md
|-- tests/
|   |-- fixtures/
|   |   +-- prompting-gpt-image-2-resolved-block.md
|   |-- __init__.py
|   |-- conftest.py
|   |-- e2e_comparison.py
|   |-- test_adversarial_v3.py
|   |-- test_as_of_date.py
|   |-- test_bird_x.py
|   |-- test_bluesky.py
|   |-- test_briefing_v3.py
|   |-- test_categories.py
|   |-- test_category_integration.py
|   |-- test_check_config_memory_dir.py
|   |-- test_check_config_ytdlp_detection.py
|   |-- test_chrome_cookies.py
|   |-- test_chromium_browsers.py
|   |-- test_cjk.py
|   |-- test_cli_competitors.py
|   |-- test_cli_hiring_signals.py
|   |-- test_cli_v3.py
|   |-- test_cluster_v3.py
|   |-- test_competitor_fanout.py
|   |-- test_competitor_subrun_isolation.py
|   |-- test_competitors_plan_threading.py
|   |-- test_competitors_resolve_integration.py
|   |-- test_competitors.py
|   |-- test_cookie_extract.py
|   |-- test_dates_v3.py
|   |-- test_dates.py
|   |-- test_dedupe_v3.py
|   |-- test_digg.py
|   |-- test_entity_extract_v3.py
|   |-- test_entity_extract.py
|   |-- test_env_cookies.py
|   |-- test_env_default_search.py
|   |-- test_env_include_sources_default.py
|   |-- test_env_keychain.py
|   |-- test_env_pass.py
|   |-- test_env_v3.py
|   |-- test_evaluator_v3.py
|   |-- test_footer_nudge_suppression.py
|   |-- test_fun_vote_weighting.py
|   |-- test_fusion_v3.py
|   |-- test_github_unauth.py
|   |-- test_github.py
|   |-- test_grounding_v3.py
|   |-- test_hackernews.py
|   |-- test_health.py
|   |-- test_hermes_skillignore.py
|   |-- test_hiring_signals_normalize.py
|   |-- test_hiring_signals.py
|   |-- test_html_render.py
|   |-- test_http_v3.py
|   |-- test_instagram_sc.py
|   |-- test_instagram.py
|   |-- test_internals_v3.py
|   |-- test_jobs_source.py
|   |-- test_last_run_state.py
|   |-- test_normalize_v3.py
|   |-- test_pinterest.py
|   +-- test_pipeline_v3.py
|   ... (truncated, 64 more)
|-- .clawhubignore
|-- .gitattributes
|-- .gitignore
|-- AGENTS.md
|-- CHANGELOG.md
|-- CLAUDE.md
|-- CONCEPTS.md
|-- CONFIGURATION.md
|-- CONTRIBUTORS.md
|-- gemini-extension.json
|-- greptile.json
|-- HERMES_SETUP.md
|-- LICENSE
|-- pyproject.toml
|-- README.md
+-- test-run.log
```

## Root Files

| File | Description |
|------|-------------|
| `.gitignore` | Git ignore rules |
| `AGENTS.md` | AI agent instructions |
| `CHANGELOG.md` | Changelog |
| `CLAUDE.md` | Claude AI instructions |
| `CONCEPTS.md` |  |
| `CONFIGURATION.md` |  |
| `CONTRIBUTORS.md` |  |
| `HERMES_SETUP.md` |  |
| `LICENSE` | Open source license |
| `README.md` | Project documentation |
| `gemini-extension.json` |  |
| `greptile.json` |  |
| `pyproject.toml` | Python project config |
| `test-run.log` |  |
| `uv.lock` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.agents/` |  |
| `.claude-plugin/` |  |
| `.github/` | GitHub Actions / templates |
| `docs/` | Documentation |
| `fixtures/` | Test fixtures |
| `hooks/` | Hooks / lifecycle functions |
| `mcp/` |  |
| `media/` |  |
| `skills/` |  |
| `tests/` | Test files |

---

*Auto-generated by scripts/analyze-repo.mjs*