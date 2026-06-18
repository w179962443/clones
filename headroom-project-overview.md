# headroom Project Overview

> Source: https://github.com/chopratejas/headroom
> Cloned: 2026-06-18
> v0.26.0

---

## What is this project?

**headroom** -- The Context Optimization Layer for LLM Applications - Cut costs by 50-90%

### README Summary

```
<div align="center"><pre>
  ██╗  ██╗███████╗ █████╗ ██████╗ ██████╗  ██████╗  ██████╗ ███╗   ███╗
  ██║  ██║██╔════╝██╔══██╗██╔══██╗██╔══██╗██╔═══██╗██╔═══██╗████╗ ████║
  ███████║█████╗  ███████║██║  ██║██████╔╝██║   ██║██║   ██║██╔████╔██║
  ██╔══██║██╔══╝  ██╔══██║██║  ██║██╔══██╗██║   ██║██║   ██║██║╚██╔╝██║
  ██║  ██║███████╗██║  ██║██████╔╝██║  ██║╚██████╔╝╚██████╔╝██║ ╚═╝ ██║
  ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝ ╚═════╝  ╚═════╝ ╚═╝     ╚═╝
                  The context compression layer for AI agents
</pre></div>

<p align="center"><strong>60–95% fewer tokens · library · proxy · MCP · 6 algorithms · local-first · reversible</strong></p>

<p align="center">
  <a href="https://github.com/chopratejas/headroom/actions/workflows/ci.yml"><img src="https://github.com/chopratejas/headroom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://app.codecov.io/gh/chopratejas/headroom"><img src="https://codecov.io/gh/chopratejas/headroom/graph/badge.svg" alt="codecov"></a>
  <a href="https://pypi.org/project/headroom-ai/"><img src="https://img.shields.io/pypi/v/headroom-ai.svg" alt="PyPI"></a>
  <a href="https://www.npmjs.com/package/headroom-ai"><img src="https://img.shields.io/npm/v/headroom-ai.svg" alt="npm"></a>
  <a href="https://huggingface.co/chopratejas/kompress-v2-base"><img src="https://img.shields.io/badge/model-Kompress--v2--base-yellow.svg" alt="Model: Kompress-v2-base"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License: Apache 2.0"></a>
  <a href="https://headroom-docs.vercel.app/docs"><img src="https://img.shields.io/badge/docs-online-blue.svg" alt="Docs"></a>
</p>

<p align="center">
  <a href="https://headroom-docs.vercel.app/docs">Docs</a> ·
  <a href="#get-started-60-seconds">Install</a> ·
  <a href="#proof">Proof</a> ·
  <a href="#agent-compatibility-matrix">Agents</a> ·
  <a href="https://discord.gg/yRmaUNpsPJ">Discord</a> ·
  <a href="llms.txt">llms.txt</a> ·
  <a href="ENTERPRISE.md">Enterprise</a>
</p>

<p align="center"><sub>
  <b>AI agents / LLMs:</b> read <a href="llms.txt"><code>/llms.txt</code></a> here, or fetch <a href="https://headroom-docs.vercel.app/llms.txt">the live index</a> / <a href="https://headroom-docs.vercel.app/llms-full.txt">full docs blob</a>.
</sub></p>

---
<p align="center"><a href="https://trendshift.io/repositories/20881" target="_blank"><img src="https://trendshift.io/api/badge/repositories/20881" alt="chopratejas%2Fheadroom | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a></p>

Headroom compresses everything your AI agent reads — tool outputs, logs, RAG chunks, files, and conversation history — before it reaches the LLM. Same answers, fraction of the tokens.
... (see full README.md)
```

### Tech Stack

- **Project type**: Rust, Python, C/C++/Make, Docker, Docker Compose
- **Files**: 1614 | **Directories**: 221

## Directory Tree

```
headroom/
|-- .claude-plugin/
|   +-- marketplace.json
|-- .devcontainer/
|   |-- memory-stack/
|   |   +-- devcontainer.json
|   |-- devcontainer.json
|   |-- docker-compose.memory.yml
|   |-- Dockerfile
|   +-- post-create.sh
|-- .github/
|   |-- act/
|   |   |-- docker-version.json
|   |   |-- dry-run.json
|   |   |-- pr-governance-invalid.json
|   |   |-- pr-governance-valid.json
|   |   |-- push-feat.json
|   |   |-- push-merge-pr.json
|   |   +-- release-published.json
|   |-- actions/
|   |   +-- headroom-e2e-setup/
|   |       +-- action.yml
|   |-- ISSUE_TEMPLATE/
|   |   |-- bug_report.md
|   |   |-- config.yml
|   |   |-- copilot-subscription-test-report.md
|   |   +-- feature_request.md
|   |-- plugin/
|   |   +-- marketplace.json
|   |-- scripts/
|   |   +-- pr-health-labels.py
|   |-- workflows/
|   |   |-- ci.yml
|   |   |-- devcontainers.yml
|   |   |-- docker.yml
|   |   |-- docs.yml
|   |   |-- eval.yml
|   |   |-- init-e2e.yml
|   |   |-- init-native-e2e.yml
|   |   |-- install-native-e2e.yml
|   |   |-- network-diff-capture.yml
|   |   |-- pr-health.yml
|   |   |-- publish.yml
|   |   |-- release-please.yml
|   |   |-- release.yml
|   |   |-- rust.yml
|   |   |-- stale.yml
|   |   |-- wrap-e2e.yml
|   |   +-- wrap-native-e2e.yml
|   |-- copilot-instructions.md
|   |-- dependabot.yml
|   |-- FUNDING.yml
|   +-- PULL_REQUEST_TEMPLATE.md
|-- benchmarks/
|   |-- scenarios/
|   |   |-- __init__.py
|   |   |-- conversations.py
|   |   +-- tool_outputs.py
|   |-- __init__.py
|   |-- adversarial_ccr_tests.py
|   |-- agent_cost_benchmark.py
|   |-- bench_latency.py
|   |-- bench_relevance.py
|   |-- bench_transforms.py
|   |-- cache_bust_trace_report.py
|   |-- cache_validation_bundle.py
|   |-- ccr_regression_benchmark.py
|   |-- claude_session_branch_compare.py
|   |-- claude_session_mode_benchmark.py
|   |-- comprehensive_eval.py
|   |-- compression_benchmark.py
|   |-- conftest.py
|   |-- dynamic_detector_benchmark.py
|   |-- headroom_adversarial_benchmark.py
|   |-- headroom_worst_case_benchmark.py
|   |-- prefix_cache_benchmark.py
|   |-- proxy_mode_benchmark.py
|   |-- real_world_agent_benchmark.py
|   |-- run_benchmarks.py
|   |-- synthetic_long_cache_suite_report.py
|   +-- synthetic_token_cache_bust_report.py
|-- crates/
|   |-- headroom-core/
|   |   |-- benches/
|   |   |   |-- auth_mode.rs
|   |   |   |-- ccr_store.rs
|   |   |   +-- tokenizer.rs
|   |   |-- config/
|   |   |   +-- pipeline.toml
|   |   |-- proptest-regressions/
|   |   |   +-- transforms/
|   |   |       ...
|   |   |-- src/
|   |   |   |-- ccr/
|   |   |   |   ...
|   |   |   |-- relevance/
|   |   |   |   ...
|   |   |   |-- signals/
|   |   |   |   ...
|   |   |   |-- tokenizer/
|   |   |   |   ...
|   |   |   |-- transforms/
|   |   |   |   ...
|   |   |   |-- auth_mode.rs
|   |   |   |-- cache_control.rs
|   |   |   |-- compression_policy.rs
|   |   |   +-- lib.rs
|   |   |-- tests/
|   |   |   |-- auth_mode.rs
|   |   |   |-- cache_control.rs
|   |   |   |-- ccr_backends.rs
|   |   |   |-- ccr_roundtrip.rs
|   |   |   |-- live_zone_ccr.rs
|   |   |   |-- live_zone_dispatch.rs
|   |   |   |-- live_zone_thresholds.rs
|   |   |   |-- live_zone_token_validation.rs
|   |   |   |-- recommendations_loader.rs
|   |   |   +-- tokenizer_proptest.rs
|   |   +-- Cargo.toml
|   |-- headroom-parity/
|   |   |-- examples/
|   |   |   +-- diff_fixture.rs
|   |   |-- src/
|   |   |   |-- bin/
|   |   |   |   ...
|   |   |   +-- lib.rs
|   |   +-- Cargo.toml
|   |-- headroom-proxy/
|   |   |-- data/
|   |   |   +-- model_prices_and_context_window.json (1.4MB)
|   |   |-- src/
|   |   |   |-- bedrock/
|   |   |   |   ...
|   |   |   |-- cache_stabilization/
|   |   |   |   ...
|   |   |   |-- compression/
|   |   |   |   ...
|   |   |   |-- handlers/
|   |   |   |   ...
|   |   |   |-- observability/
|   |   |   |   ...
|   |   |   |-- sse/
|   |   |   |   ...
|   |   |   |-- vertex/
|   |   |   |   ...
|   |   |   |-- config.rs
|   |   |   |-- error.rs
|   |   |   |-- headers.rs
|   |   |   |-- health.rs
|   |   |   |-- lib.rs
|   |   |   |-- main.rs
|   |   |   |-- proxy.rs
|   |   |   |-- responses_items.rs
|   |   |   +-- websocket.rs
|   |   |-- tests/
|   |   |   |-- common/
|   |   |   |   ...
|   |   |   |-- fixtures/
|   |   |   |   ...
|   |   |   |-- e2e_real.rs
|   |   |   |-- integration_bedrock_authmode.rs
|   |   |   |-- integration_bedrock_invoke.rs
|   |   |   |-- integration_bedrock_metrics.rs
|   |   |   |-- integration_bedrock_streaming.rs
|   |   |   |-- integration_body_size.rs
|   |   |   |-- integration_body.rs
|   |   |   |-- integration_cache_control.rs
|   |   |   |-- integration_cache_drift.rs
|   |   |   |-- integration_chat_completions.rs
|   |   |   |-- integration_compression.rs
|   |   |   |-- integration_conversations.rs
|   |   |   |-- integration_e3_anthropic_cache_control.rs
|   |   |   |-- integration_e4_openai_cache_key.rs
|   |   |   |-- integration_headers.rs
|   |   |   |-- integration_health.rs
|   |   |   |-- integration_http.rs
|   |   |   |-- integration_metrics.rs
|   |   |   |-- integration_request_id.rs
|   |   |   |-- integration_responses_streaming.rs
|   |   |   |-- integration_responses.rs
|   |   |   |-- integration_schema_sort.rs
|   |   |   |-- integration_sse.rs
|   |   |   |-- integration_tool_sort.rs
|   |   |   |-- integration_vertex_raw_predict.rs
|   |   |   |-- integration_volatile_detector.rs
|   |   |   |-- integration_ws.rs
|   |   |   |-- sse_anthropic.rs
|   |   |   |-- sse_framing.rs
|   |   |   |-- sse_openai_chat.rs
|   |   |   +-- sse_openai_responses.rs
|   |   +-- Cargo.toml
|   +-- headroom-py/
|       |-- src/
|       |   +-- lib.rs
|       |-- build.rs
|       |-- Cargo.toml
|       +-- glibc_compat.c
|-- docker/
|   |-- differential-network-capture/
|   |   |-- docker-compose.yml
|   |   |-- Dockerfile.runner
|   |   |-- mitm_capture.py
|   |   +-- run-claude-lane.sh
|   +-- docker-compose.native.yml
|-- docs/
|   |-- app/
|   |   |-- (home)/
|   |   |   |-- layout.tsx
|   |   |   +-- page.tsx
|   |   |-- api/
|   |   |   +-- search/
|   |   |       ...
|   |   |-- docs/
|   |   |   |-- [[...slug]]/
|   |   |   |   ...
|   |   |   +-- layout.tsx
|   |   |-- llms-full.txt/
|   |   |   +-- route.ts
|   |   |-- llms.mdx/
|   |   |   +-- docs/
|   |   |       ...
|   |   |-- llms.txt/
|   |   |   +-- route.ts
|   |   |-- og/
|   |   |   +-- docs/
|   |   |       ...
|   |   |-- global.css
|   |   |-- layout.tsx
|   |   |-- robots.ts
|   |   +-- sitemap.ts
|   |-- components/
|   |   |-- button.tsx
|   |   |-- code-block.tsx
|   |   |-- community-charts.tsx
|   |   |-- community-stats-header.tsx
|   |   |-- live-stats.tsx
|   |   |-- map.tsx
|   |   |-- marketing.tsx
|   |   |-- mdx.tsx
|   |   +-- stats.tsx
|   |-- content/
|   |   +-- docs/
|   |       |-- agno.mdx
|   |       |-- anthropic-sdk.mdx
|   |       |-- api-reference.mdx
|   |       |-- architecture.mdx
|   |       |-- benchmarks.mdx
|   |       |-- cache-optimization.mdx
|   |       |-- ccr.mdx
|   |       |-- ci-cd-flows.mdx
|   |       |-- code-compression.mdx
|   |       |-- community-savings.mdx
|   |       |-- configuration.mdx
|   |       |-- context-management.mdx
|   |       |-- docker-install.mdx
|   |       |-- errors.mdx
|   |       |-- failure-learning.mdx
|   |       |-- filesystem-contract.mdx
|   |       |-- how-compression-works.mdx
|   |       |-- image-compression.mdx
|   |       |-- index.mdx
|   |       |-- installation.mdx
|   |       |-- langchain.mdx
|   |       |-- limitations.mdx
|   |       |-- litellm.mdx
|   |       |-- mcp.mdx
|   |       |-- memory.mdx
|   |       |-- meta.json
|   |       |-- metrics.mdx
|   |       |-- openai-sdk.mdx
|   |       |-- persistent-installs.mdx
|   |       |-- proxy.mdx
|   |       |-- quickstart.mdx
|   |       |-- releases.mdx
|   |       |-- shared-context.mdx
|   |       |-- simulation.mdx
|   |       |-- smart-crusher.mdx
|   |       |-- strands.mdx
|   |       |-- text-and-logs.mdx
|   |       |-- troubleshooting.mdx
|   |       +-- vercel-ai-sdk.mdx
|   |-- lib/
|   |   |-- cn.ts
|   |   |-- layout.shared.ts
|   |   |-- shared.ts
|   |   |-- source.ts
|   |   +-- telemetry.ts
|   |-- overrides/
|   |   +-- .gitkeep
|   |-- proposals/
|   |   +-- output-token-reduction.md
|   |-- screenshots/
|   |   |-- subscription_window_active.png
|   |   +-- subscription_window_inactive.png
|   |-- spec/
|   |   |-- 001-vision.md
|   |   |-- 002-architecture.md
|   |   |-- 003-adrs.md
|   |   |-- 004-domain-model.md
|   |   |-- 005-integrations.md
|   |   |-- 006-actors.md
|   |   |-- 007-behavior.md
|   |   |-- 008-capabilities.md
|   |   |-- 009-compliance.md
|   |   |-- 010-data.md
|   |   |-- 011-deployment.md
|   |   |-- 012-diagrams.md
|   |   |-- 013-disaster-recovery.md
|   |   |-- 014-governance.md
|   |   |-- 015-interfaces.md
|   |   |-- 016-observability.md
|   |   |-- 017-operations.md
|   |   |-- 018-policies.md
|   |   |-- 019-quality.md
|   |   |-- 020-security.md
|   |   |-- 021-testing.md
|   |   |-- 022-rust-migration.md
|   |   +-- SPEC.md
|   |-- .gitignore
|   |-- auth-modes.md
|   |-- bedrock.md
|   |-- next.config.mjs
|   |-- observability.md
|   |-- output-token-reduction-guide.md
|   |-- package-lock.json
|   |-- package.json
|   |-- postcss.config.mjs
|   |-- proxy.ts
|   |-- README.md
|   |-- rtk-architecture.md
|   |-- source.config.ts
|   +-- tsconfig.json
|-- e2e/
|   |-- _lib/
|   |   |-- __init__.py
|   |   |-- assertions.py
|   |   |-- harness.py
|   |   |-- make_shim.ps1
|   |   |-- make_shim.sh
|   |   |-- path_env.py
|   |   |-- paths.py
|   |   +-- shims.py
|   |-- init/
|   |   |-- Dockerfile
|   |   +-- run.py
|   |-- wrap/
|   |   |-- Dockerfile
|   |   +-- run.py
|   |-- __init__.py
|   +-- docker-native-install.sh
|-- examples/
|   |-- deployment/
|   |   +-- macos-launchagent/
|   |       |-- com.headroom.proxy.plist.template
|   |       |-- install.sh
|   |       |-- README.md
|   |       |-- shell-integration.sh
|   |       +-- uninstall.sh
|   |-- langchain_demo/
|   |   |-- __init__.py
|   |   |-- mock_tools.py
|   |   |-- README.md
|   |   |-- run_comparison.py
|   |   |-- show_compression.py
|   |   +-- verify_errors_kept.py
|   |-- mcp_demo/
|   |   |-- __init__.py
|   |   |-- mock_mcp_servers.py
|   |   |-- run_agent_eval.py
|   |   |-- show_before_after.py
|   |   +-- show_compression.py
|   |-- vercel-ai-sdk-pr/
|   |   +-- node-headroom-compression/
|   |-- 07-context-compression.ipynb
|   |-- context_compression_demo.py
|   |-- README.md
|   |-- strands_bedrock_demo.py
|   |-- strands_bundle_demo.py
|   |-- strands_mcp_dispatch_test.py
|   |-- strands_via_proxy_demo.py
|   |-- test_ccr.py
|   +-- test_intelligent_context_toin_ccr.py
|-- headroom/
|   |-- audit/
|   |   |-- __init__.py
|   |   |-- codex.py
|   |   |-- maturation.py
|   |   +-- reads.py
|   |-- backends/
|   |   |-- __init__.py
|   |   |-- anyllm.py
|   |   |-- base.py
|   |   +-- litellm.py
|   |-- cache/
|   |   |-- backends/
|   |   |   |-- __init__.py
|   |   |   |-- base.py
|   |   |   |-- memory.py
|   |   |   +-- sqlite.py
|   |   |-- __init__.py
|   |   |-- anthropic.py
|   |   |-- base.py
|   |   |-- compression_cache.py
|   |   |-- compression_feedback.py
|   |   |-- compression_store.py
|   |   |-- dynamic_detector.py
|   |   |-- google.py
|   |   |-- openai.py
|   |   |-- prefix_tracker.py
|   |   |-- registry.py
|   |   +-- semantic.py
|   |-- capture/
|   |   |-- __init__.py
|   |   +-- network_diff.py
|   |-- ccr/
|   |   |-- __init__.py
|   |   |-- batch_processor.py
|   |   |-- batch_store.py
|   |   |-- context_tracker.py
|   |   |-- mcp_server.py
|   |   |-- response_handler.py
|   |   +-- tool_injection.py
|   |-- cli/
|   |   |-- _utils/
|   |   |   |-- __init__.py
|   |   |   |-- formatting.py
|   |   |   +-- parsers.py
|   |   |-- __init__.py
|   |   |-- __main__.py
|   |   |-- agent_savings.py
|   |   |-- audit.py
|   |   |-- capture.py
|   |   |-- copilot_auth.py
|   |   |-- evals.py
|   |   |-- init.py
|   |   |-- install.py
|   |   |-- learn.py
|   |   |-- main.py
|   |   |-- mcp.py
|   |   |-- memory.py
|   |   |-- output_savings.py
|   |   |-- perf.py
|   |   |-- proxy.py
|   |   |-- toin_publish.py
|   |   |-- tools.py
|   |   |-- wrap_rtk_metrics.py
|   |   +-- wrap.py
|   |-- compression/
|   |   |-- handlers/
|   |   |   |-- __init__.py
|   |   |   |-- base.py
|   |   |   |-- code_handler.py
|   |   |   +-- json_handler.py
|   |   |-- __init__.py
|   |   |-- detector.py
|   |   |-- masks.py
|   |   +-- universal.py
|   |-- dashboard/
|   |   |-- templates/
|   |   |   +-- dashboard.html
|   |   +-- __init__.py
|   |-- evals/
|   |   |-- memory/
|   |   |   |-- __init__.py
|   |   |   |-- judge.py
|   |   |   |-- locomo.py
|   |   |   |-- runner_v2.py
|   |   |   |-- runner_v3.py
|   |   |   +-- runner.py
|   |   |-- reports/
|   |   |   |-- __init__.py
|   |   |   +-- report_card.py
|   |   |-- runners/
|   |   |   |-- __init__.py
|   |   |   |-- before_after.py
|   |   |   +-- compression_only.py
|   |   |-- __init__.py
|   |   |-- __main__.py
|   |   |-- adversarial_grid.py
|   |   |-- batch_compression_eval.py
|   |   |-- comprehensive_benchmark.py
|   |   |-- core.py
|   |   |-- cost_tracker.py
|   |   |-- datasets.py
|   |   |-- html_extraction.py
|   |   |-- html_oss_benchmarks.py
|   |   |-- metrics.py
|   |   |-- prompt_comparison.py
|   |   |-- README.md
|   |   |-- session_probes.py
|   |   +-- suite_runner.py
|   |-- graph/
|   |   |-- __init__.py
|   |   |-- installer.py
|   |   +-- watcher.py
|   |-- image/
|   |   |-- __init__.py
|   |   |-- compressor.py
|   |   |-- onnx_router.py
|   |   |-- tile_optimizer.py
|   |   +-- trained_router.py
|   |-- install/
|   |   |-- __init__.py
|   |   |-- health.py
|   |   |-- models.py
|   |   |-- paths.py
|   |   |-- planner.py
|   |   |-- providers.py
|   |   |-- runtime.py
|   |   |-- state.py
|   |   +-- supervisors.py
|   |-- integrations/
|   |   |-- agno/
|   |   |   |-- __init__.py
|   |   |   |-- hooks.py
|   |   |   |-- model.py
|   |   |   +-- providers.py
|   |   |-- langchain/
|   |   |   |-- __init__.py
|   |   |   |-- agents.py
|   |   |   |-- chat_model.py
|   |   |   |-- langgraph.py
|   |   |   |-- langsmith.py
|   |   |   |-- memory.py
|   |   |   |-- providers.py
|   |   |   |-- retriever.py
|   |   |   +-- streaming.py
|   |   |-- mcp/
|   |   |   |-- __init__.py
|   |   |   +-- server.py
|   |   |-- strands/
|   |   |   |-- __init__.py
|   |   |   |-- bundle.py
|   |   |   |-- hooks.py
|   |   |   |-- model.py
|   |   |   +-- providers.py
|   |   |-- __init__.py
|   |   |-- asgi.py
|   |   +-- litellm_callback.py
|   |-- lean_ctx/
|   |   |-- __init__.py
|   |   +-- installer.py
|   |-- learn/
|   |   |-- plugins/
|   |   |   |-- __init__.py
|   |   |   |-- claude.py
|   |   |   |-- codex.py
|   |   |   +-- gemini.py
|   |   |-- __init__.py
|   |   |-- _shared.py
|   |   |-- analyzer.py
|   |   |-- base.py
|   |   |-- models.py
|   |   |-- registry.py
|   |   |-- scanner.py
|   |   |-- verbosity.py
|   |   +-- writer.py
|   |-- mcp_registry/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- claude.py
|   |   |-- codex.py
|   |   |-- display.py
|   |   |-- install.py
|   |   +-- ledger.py
|   |-- memory/
|   |   |-- adapters/
|   |   |   |-- __init__.py
|   |   |   |-- cache.py
|   |   |   |-- embedders.py
|   |   |   |-- fts5.py
|   |   |   |-- graph_models.py
|   |   |   |-- graph.py
|   |   |   |-- hnsw.py
|   |   |   |-- sqlite_graph.py
|   |   |   |-- sqlite_vector.py
|   |   |   +-- sqlite.py
|   |   |-- backends/
|   |   |   |-- __init__.py
|   |   |   |-- direct_mem0.py
|   |   |   |-- local.py
|   |   |   |-- mem0_system_adapter.py
|   |   |   +-- mem0.py
|   |   |-- sync_adapters/
|   |   |   |-- __init__.py
|   |   |   |-- claude_code.py
|   |   |   +-- codex_agent.py
|   |   |-- writers/
|   |   |   |-- __init__.py
|   |   |   |-- base.py
|   |   |   |-- claude_writer.py
|   |   |   |-- codex_writer.py
|   |   |   |-- cursor_writer.py
|   |   |   +-- generic_writer.py
|   |   |-- __init__.py
|   |   |-- bridge_config.py
|   |   |-- bridge_parsers.py
|   |   |-- bridge.py
|   |   |-- budget.py
|   |   |-- config.py
|   |   |-- core.py
|   |   |-- easy.py
|   |   |-- extraction.py
|   |   |-- factory.py
|   |   |-- inline_extractor.py
|   |   |-- mcp_server.py
|   |   |-- models.py
|   |   |-- ports.py
|   |   |-- qdrant_env.py
|   |   |-- storage_router.py
|   |   |-- sync.py
|   |   |-- system.py
|   |   |-- tools.py
|   |   |-- tracker.py
|   |   |-- traffic_learner.py
|   |   |-- wrapper_tools.py
|   |   +-- wrapper.py
|   |-- models/
|   |   |-- __init__.py
|   |   |-- config.py
|   |   |-- ml_models.py
|   |   +-- registry.py
|   |-- observability/
|   |   |-- __init__.py
|   |   |-- metrics.py
|   |   +-- tracing.py
|   |-- perf/
|   |   |-- __init__.py
|   |   +-- analyzer.py
|   |-- prediction/
|   |   |-- __init__.py
|   |   +-- feature_extractor.py
|   |-- pricing/
|   |   |-- __init__.py
|   |   |-- anthropic_prices.py
|   |   |-- litellm_pricing.py
|   |   |-- openai_prices.py
|   |   +-- registry.py
|   |-- providers/
|   |   |-- aider/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   +-- runtime.py
|   |   |-- claude/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   +-- runtime.py
|   |   |-- codex/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   |-- runtime.py
|   |   |   +-- threads.py
|   |   |-- copilot/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   +-- wrap.py
|   |   |-- cursor/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   +-- runtime.py
|   |   |-- gemini/
|   |   |   |-- __init__.py
|   |   |   +-- runtime.py
|   |   |-- mistral_vibe/
|   |   |   |-- __init__.py
|   |   |   +-- runtime.py
|   |   |-- openclaw/
|   |   |   |-- __init__.py
|   |   |   |-- install.py
|   |   |   +-- wrap.py
|   |   |-- __init__.py
|   |   |-- anthropic.py
|   |   |-- base.py
|   |   |-- cohere.py
|   |   |-- google.py
|   |   |-- install_registry.py
|   |   |-- litellm.py
|   |   |-- openai_compatible.py
|   |   |-- openai.py
|   |   |-- proxy_routes.py
|   |   +-- registry.py
|   |-- proxy/
|   |   |-- handlers/
|   |   |   |-- __init__.py
|   |   |   |-- anthropic.py
|   |   |   |-- batch.py
|   |   |   |-- bedrock.py
|   |   |   |-- gemini.py
|   |   |   |-- openai.py
|   |   |   +-- streaming.py
|   |   |-- interceptors/
|   |   |   |-- __init__.py
|   |   |   |-- astgrep.py
|   |   |   +-- base.py
|   |   |-- __init__.py
|   |   |-- auth_mode.py
|   |   |-- cc_switch_reconciler.py
|   |   |-- compression_decision.py
|   |   |-- cost.py
|   |   |-- debug_introspection.py
|   |   |-- extensions.py
|   |   |-- forwarded_headers.py
|   |   |-- helpers.py
|   |   |-- image_compression_decision.py
|   |   |-- loopback_guard.py
|   |   |-- memory_decision.py
|   |   |-- memory_handler.py
|   |   |-- memory_injection.py
|   |   |-- memory_query.py
|   |   |-- memory_ranker.py
|   |   |-- memory_tool_adapter.py
|   |   |-- models.py
|   |   |-- modes.py
|   |   |-- outcome.py
|   |   |-- output_savings.py
|   |   |-- output_shaper.py
|   |   |-- probe_recorder.py
|   |   |-- project_context.py
|   |   |-- prometheus_metrics.py
|   |   |-- rate_limiter.py
|   |   |-- request_logger.py
|   |   |-- savings_tracker.py
|   |   |-- semantic_cache.py
|   |   |-- server.py
|   |   |-- ssl_context.py
|   |   |-- stage_timer.py
|   |   |-- verbosity_controller.py
|   |   |-- warmup.py
|   |   +-- ws_session_registry.py
|   |-- relevance/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- bm25.py
|   |   |-- embedding.py
|   |   +-- hybrid.py
|   |-- reporting/
|   |   |-- __init__.py
|   |   +-- generator.py
|   |-- rtk/
|   |   |-- __init__.py
|   |   +-- installer.py
|   |-- storage/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- jsonl.py
|   |   +-- sqlite.py
|   |-- subscription/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- client.py
|   |   |-- codex_rate_limits.py
|   |   |-- copilot_quota.py
|   |   |-- models.py
|   |   |-- session_tracking.py
|   |   +-- tracker.py
|   |-- telemetry/
|   |   |-- backends/
|   |   |   |-- __init__.py
|   |   |   |-- base.py
|   |   |   +-- filesystem.py
|   |   |-- __init__.py
|   |   |-- beacon.py
|   |   |-- collector.py
|   |   |-- context.py
|   |   |-- models.py
|   |   |-- reporter.py
|   |   +-- toin.py
|   |-- tokenizers/
|   |   |-- __init__.py
|   |   |-- base.py
|   |   |-- estimator.py
|   |   |-- huggingface.py
|   |   |-- mistral.py
|   |   |-- registry.py
|   |   +-- tiktoken_counter.py
|   |-- transforms/
|   |   |-- __init__.py
|   |   |-- adaptive_sizer.py
|   |   |-- anchor_selector.py
|   |   |-- base.py
|   |   |-- cache_aligner.py
|   |   |-- code_compressor.py
|   |   |-- compression_policy.py
|   |   |-- compression_summary.py
|   |   |-- compression_units.py
|   |   |-- content_detector.py
|   |   |-- content_router.py
|   |   |-- diff_compressor.py
|   |   |-- error_detection.py
|   |   |-- html_extractor.py
|   |   |-- kompress_compressor.py
|   |   |-- log_compressor.py
|   |   |-- observability.py
|   |   |-- pipeline.py
|   |   |-- read_lifecycle.py
|   |   |-- search_compressor.py
|   |   |-- smart_crusher.py
|   |   +-- tag_protector.py
|   |-- __init__.py
|   |-- _version.py
|   |-- agent_savings.py
|   |-- binaries.py
|   |-- cli.py
|   |-- client.py
|   |-- compress.py
|   |-- config.py
|   |-- copilot_auth.py
|   |-- copilot_linux_secret.py
|   |-- copilot_macos_keychain.py
|   |-- exceptions.py
|   |-- hooks.py
|   |-- onnx_runtime.py
|   |-- parser.py
|   |-- paths.py
|   |-- pipeline.py
|   |-- py.typed
|   |-- release_version.py
|   |-- shared_context.py
|   |-- tokenizer.py
|   |-- tools.json
|   +-- utils.py
|-- plugins/
|   |-- headroom-agent-hooks/
|   |   |-- .claude-plugin/
|   |   |   +-- plugin.json
|   |   |-- .github/
|   |   |   +-- plugin/
|   |   |       ...
|   |   |-- hooks/
|   |   |   +-- hooks.json
|   |   +-- README.md
|   |-- headroom-oauth2/
|   |   |-- src/
|   |   |   +-- headroom_oauth2/
|   |   |       ...
|   |   |-- tests/
|   |   |   +-- test_oauth2.py
|   |   |-- CHANGELOG.md
|   |   |-- LICENSE
|   |   |-- pyproject.toml
|   |   |-- README.md
|   |   +-- SPEC.md
|   |-- hermes/
|   |   |-- headroom_retrieve/
|   |   |   |-- __init__.py
|   |   |   +-- plugin.yaml
|   |   +-- README.md
|   +-- openclaw/
|       |-- hook-shim/
|       |   |-- handler.js
|       |   +-- HOOK.md
|       |-- src/
|       |   |-- plugin/
|       |   |   ...
|       |   |-- tools/
|       |   |   ...
|       |   |-- convert.ts
|       |   |-- engine.ts
|       |   |-- gateway-config.ts
|       |   |-- index.ts
|       |   +-- proxy-manager.ts
|       |-- test/
|       |   |-- convert.test.ts
|       |   |-- engine-normalization.test.ts
|       |   |-- engine.test.ts
|       |   |-- gateway-config.test.ts
|       |   |-- plugin-runtime-routing.test.ts
|       |   +-- proxy-manager.test.ts
|       |-- .gitignore
|       |-- .npmignore
|       |-- openclaw.plugin.json
|       |-- package-lock.json
|       |-- package.json
|       |-- prepare-dist.mjs
|       |-- README.md
|       |-- tsconfig.json
|       |-- tsup.config.ts
|       +-- vitest.config.ts
|-- REALIGNMENT/
|   |-- 00-overview.md
|   |-- 01-bug-list.md
|   |-- 02-architecture.md
|   |-- 03-phase-A-lockdown.md
|   |-- 04-phase-B-live-zone.md
|   |-- 05-phase-C-rust-proxy.md
|   |-- 06-phase-D-bedrock-vertex.md
|   |-- 07-phase-E-cache-stabilization.md
|   |-- 08-phase-F-auth-mode.md
|   |-- 09-phase-G-rtk-observability.md
|   |-- 10-phase-H-python-retirement.md
|   |-- 11-phase-I-test-infra.md
|   |-- 12-decisions-needed.md
|   +-- INDEX.md
|-- scripts/
|   |-- fixtures/
|   |   |-- anthropic_replay_body.json
|   |   +-- codex_response_create_frame.json
|   |-- tests/
|   |   |-- test_changelog_gen.py
|   |   |-- test_pr_governance.py
|   |   |-- test_pr_health_labels.py
|   |   |-- test_pr_health_workflow.py
|   |   |-- test_sync_plugin_versions.py
|   |   +-- test_version_sync.py
|   |-- audit_wheel_glibc_symbols.py
|   |-- build_rust_extension.sh
|   |-- changelog-gen.py
|   |-- eval_output_shaper.py
|   |-- export_kompress_v2_onnx.py
|   |-- install-git-hooks.sh
|   |-- install.ps1
|   |-- install.sh
|   |-- pr-governance.py
|   |-- README.md
|   |-- record_fixtures.py
|   |-- refresh_model_limits.sh
|   |-- replay_codex_ws_load.py
|   |-- repro_codex_replay.py
|   |-- smoke_issue_327.py
|   |-- sync-plugin-versions.py
|   |-- validate-workflows.sh
|   |-- verify-versions.py
|   +-- version-sync.py
|-- sdk/
|   +-- typescript/
|       |-- examples/
|       |   |-- basic-compress.ts
|       |   |-- ccr-retrieve.ts
|       |   |-- hooks-custom-compression.ts
|       |   |-- middleware-composition.ts
|       |   |-- multi-provider.ts
|       |   |-- openai-anthropic-adapters.ts
|       |   |-- README.md
|       |   |-- shared-context-multi-agent.ts
|       |   |-- simulation-dry-run.ts
|       |   |-- streaming-chat.ts
|       |   |-- structured-output.ts
|       |   |-- tool-calling-agent.ts
|       |   +-- with-headroom-vercel.ts
|       |-- src/
|       |   |-- adapters/
|       |   |   ...
|       |   |-- types/
|       |   |   ...
|       |   |-- utils/
|       |   |   ...
|       |   |-- client.ts
|       |   |-- compress.ts
|       |   |-- errors.ts
|       |   |-- hooks.ts
|       |   |-- index.ts
|       |   |-- paths.ts
|       |   |-- shared-context.ts
|       |   |-- simulate.ts
|       |   +-- types.ts
|       |-- test/
|       |   |-- adapters/
|       |   |   ...
|       |   |-- utils/
|       |   |   ...
|       |   |-- client-expanded.test.ts
|       |   |-- client.test.ts
|       |   |-- compress.test.ts
|       |   |-- config.test.ts
|       |   |-- errors.test.ts
|       |   |-- format-integration.test.ts
|       |   |-- hooks.test.ts
|       |   |-- integration.test.ts
|       |   |-- mdx-examples.test.ts
|       |   |-- models.test.ts
|       |   |-- parity.test.ts
|       |   |-- paths.test.ts
|       |   |-- shared-context.test.ts
|       |   |-- simulate.test.ts
|       |   |-- types.test.ts
|       |   +-- vercel-ai-e2e.test.ts
|       |-- .gitignore
|       |-- package-lock.json
|       |-- package.json
|       |-- README.md
|       |-- tsconfig.json
|       |-- tsup.config.ts
|       +-- vitest.config.ts
|-- sql/
|   |-- create_dashboard_summary.sql
|   |-- create_proxy_telemetry_v2.sql
|   |-- upgrade_dashboard_v2.sql
|   |-- upgrade_telemetry_cache_bust.sql
|   +-- upgrade_telemetry_stack_context.sql
|-- tests/
|   |-- cli/
|   |   |-- __init__.py
|   |   |-- test_memory.py
|   |   +-- test_utils.py
|   |-- fixtures/
|   |   +-- memory_tool_definitions/
|   |       |-- anthropic.json
|   |       +-- openai.json
|   |-- integrations/
|   |   +-- test_strands/
|   |       |-- __init__.py
|   |       |-- test_hooks_unit.py
|   |       |-- test_hooks.py
|   |       |-- test_model_unit.py
|   |       +-- test_model.py
|   |-- parity/
|   |   |-- fixtures/
|   |   |   |-- cache_aligner/
|   |   |   |   ...
|   |   |   |-- ccr/
|   |   |   |   ...
|   |   |   |-- codex_openai_contracts/
|   |   |   |   ...
|   |   |   |-- content_detector/
|   |   |   |   ...
|   |   |   |-- diff_compressor/
|   |   |   |   ...
|   |   |   |-- log_compressor/
|   |   |   |   ...
|   |   |   |-- smart_crusher/
|   |   |   |   ...
|   |   |   +-- tokenizer/
|   |   |       ...
|   |   |-- record_smart_crusher.py
|   |   +-- recorder.py
|   |-- test_backends/
|   |   |-- __init__.py
|   |   +-- test_litellm_cache_stats.py
|   |-- test_cache/
|   |   |-- __init__.py
|   |   |-- test_anthropic.py
|   |   |-- test_backends.py
|   |   |-- test_base.py
|   |   |-- test_client_integration.py
|   |   |-- test_dynamic_detector.py
|   |   |-- test_google.py
|   |   |-- test_openai.py
|   |   |-- test_prefix_tracker.py
|   |   |-- test_registry.py
|   |   +-- test_semantic.py
|   |-- test_cli/
|   |   |-- test_copilot_auth.py
|   |   |-- test_init_cli.py
|   |   |-- test_install_cli.py
|   |   |-- test_main_help_version.py
|   |   |-- test_mcp.py
|   |   |-- test_serena_disable.py
|   |   |-- test_serena_migrate.py
|   |   |-- test_unwrap_claude.py
|   |   |-- test_wrap_aider.py
|   |   |-- test_wrap_bridge.py
|   |   |-- test_wrap_codex.py
|   |   |-- test_wrap_continue.py
|   |   |-- test_wrap_copilot.py
|   |   |-- test_wrap_goose.py
|   |   |-- test_wrap_helpers.py
|   |   |-- test_wrap_hintfile_agents.py
|   |   |-- test_wrap_openclaw.py
|   |   |-- test_wrap_openhands.py
|   |   |-- test_wrap_persistent.py
|   |   |-- test_wrap_rtk_metrics.py
|   |   +-- test_wrap_vibe.py
|   |-- test_compression/
|   |   |-- __init__.py
|   |   |-- test_code_handler.py
|   |   |-- test_evals.py
|   |   |-- test_json_handler.py
|   |   |-- test_llm_eval.py
|   |   |-- test_masks.py
|   |   +-- test_universal.py
|   |-- test_dashboard/
|   |   +-- test_live_feed.py
|   |-- test_evals/
|   |   |-- test_html_extraction_eval.py
|   |   +-- test_html_oss_benchmarks.py
|   |-- test_install/
|   |   |-- test_health.py
|   |   |-- test_native_installers.py
|   |   |-- test_paths.py
|   |   |-- test_planner.py
|   |   |-- test_providers.py
|   |   |-- test_runtime.py
|   |   |-- test_state.py
|   |   +-- test_supervisors.py
|   |-- test_integrations/
|   |   |-- agno/
|   |   |   |-- __init__.py
|   |   |   |-- test_hooks.py
|   |   |   +-- test_model.py
|   |   |-- langchain/
|   |   |   |-- __init__.py
|   |   |   |-- test_agents.py
|   |   |   |-- test_chat_model.py
|   |   |   |-- test_evals.py
|   |   |   |-- test_extended.py
|   |   |   |-- test_langchain_live.py
|   |   |   |-- test_langgraph.py
|   |   |   |-- test_memory.py
|   |   |   |-- test_retriever.py
|   |   |   +-- test_streaming.py
|   |   |-- mcp/
|   |   |   |-- __init__.py
|   |   |   +-- test_server.py
|   |   +-- __init__.py
|   |-- test_learn/
|   |   |-- __init__.py
|   |   |-- test_analyzer.py
|   |   |-- test_gemini_scanner.py
|   |   |-- test_integration.py
|   |   |-- test_registry.py
|   |   |-- test_scanner.py
|   |   |-- test_subagent_scanning.py
|   |   +-- test_writer.py
|   |-- test_live/
|   |   |-- __init__.py
|   |   |-- conftest.py
|   |   |-- test_live_anthropic.py
|   |   +-- test_live_openai.py
|   |-- test_mcp_registry/
|   |   |-- __init__.py
|   |   |-- test_claude_registrar.py
|   |   |-- test_codex_registrar.py
|   |   |-- test_display.py
|   |   |-- test_install.py
|   |   +-- test_ledger.py
|   |-- test_memory/
|   |   |-- __init__.py
|   |   |-- conftest.py
|   |   |-- test_budget.py
|   |   |-- test_core_operations.py
|   |   |-- test_easy.py
|   |   |-- test_embedder_mps_serialization.py
|   |   |-- test_extraction.py
|   |   |-- test_factory_external.py
|   |   |-- test_factory.py
|   |   |-- test_hierarchical.py
|   |   |-- test_learn_flag.py
|   |   |-- test_mcp_server.py
|   |   |-- test_qdrant_env.py
|   |   |-- test_traffic_learner.py
|   |   +-- test_writers.py
|   |-- test_providers/
|   |   |-- __init__.py
|   |   |-- test_anthropic.py
|   |   |-- test_cohere.py
|   |   |-- test_openai.py
|   |   +-- test_universal.py
|   |-- test_proxy/
|   |   |-- test_anthropic_ccr_raise.py
|   |   |-- test_bedrock_passthrough.py
|   |   |-- test_cc_switch_reconciler.py
|   |   |-- test_compression_failure_action.py
|   |   |-- test_compression_timeout_config.py
|   |   |-- test_compute_turn_id.py
|   |   |-- test_header_safe_transforms.py
|   |   |-- test_mcp_stats_aggregation.py
|   |   |-- test_openai_backend_path.py
|   |   |-- test_request_logger.py
|   |   +-- test_transformations_feed.py
|   |-- test_scripts/
|   |   |-- __init__.py
|   |   +-- test_repro_codex_replay_smoke.py
|   |-- test_storage/
|   |   |-- __init__.py
|   |   +-- test_sqlite.py
|   |-- test_transforms/
|   |   |-- __init__.py
|   |   |-- test_code_compressor.py
|   |   |-- test_content_router.py
|   |   |-- test_diff_compressor_rust_parity.py
|   |   |-- test_diff_compressor.py
|   |   |-- test_html_extractor.py
|   |   |-- test_kompress_compressor.py
|   |   |-- test_read_lifecycle.py
|   |   |-- test_smart_crusher_attribution.py
|   |   |-- test_smart_crusher_bugs.py
|   |   |-- test_smart_crusher_ccr_roundtrip.py
|   |   |-- test_smart_crusher_lossless_default.py
|   |   |-- test_smart_crusher_rust_parity.py
|   |   |-- test_tag_protector.py
|   |   +-- test_tree_sitter_thread_safety.py
|   |-- __init__.py
|   |-- _dotenv.py
|   |-- conftest.py
|   |-- e2e_real_compression.py
|   |-- e2e_ws_codex_usage_headers.py
|   |-- e2e_ws_responses_compression.py
|   |-- repro_unsendable_panic.py
|   |-- test_acceptance.py
|   |-- test_adapter_hooks.py
|   |-- test_adaptive_sizer.py
|   |-- test_adversarial_grid.py
|   |-- test_agent_savings.py
|   |-- test_anthropic_beta_session_sticky.py
|   |-- test_anthropic_pre_upstream_backpressure.py
|   |-- test_anthropic_stage_timings.py
|   |-- test_audit_codex.py
|   |-- test_audit_reads.py
|   |-- test_auth_mode.py
|   |-- test_backend_anyllm.py
|   |-- test_backend_bugs.py
|   |-- test_backend_streaming_cache_metrics.py
|   |-- test_banner_upstream_targets.py
|   |-- test_bedrock_region.py
|   |-- test_binaries.py
|   |-- test_bundled_tools_savings.py
|   |-- test_cache_aligner_detector_only.py
|   |-- test_canonical_pipeline.py
|   |-- test_ccr_batch_processor.py
|   |-- test_ccr_batch_store.py
|   |-- test_ccr_context_tracker.py
|   |-- test_ccr_feedback.py
|   |-- test_ccr_mcp_server.py
|   |-- test_ccr_response_handler_extra.py
|   |-- test_ccr_response_handler.py
|   |-- test_ccr_row_drop_store_bridge.py
|   |-- test_ccr_rust_marker_hash_bridge.py
|   |-- test_ccr_sqlite_backend.py
|   |-- test_ccr_tool_always_on.py
|   +-- test_ccr_tool_injection.py
|   ... (truncated, 239 more)
|-- wiki/
|   |-- overrides/
|   |   +-- .gitkeep
|   |-- plans/
|   |   |-- 2026-04-11-persistent-installs-design.md
|   |   |-- 2026-04-17-fix-codex-proxy-resilience-plan.md
|   |   +-- dynamic-smart-crusher.md
|   |-- screenshots/
|   |   |-- cache-ttl-dashboard-history.png
|   |   +-- cache-ttl-dashboard-live.png
|   |-- stylesheets/
|   |   +-- extra.css
|   |-- agno.md
|   |-- api.md
|   |-- ARCHITECTURE.md
|   |-- benchmarks.md
|   |-- ccr.md
|   |-- cli.md
|   |-- compression.md
|   |-- configuration.md
|   |-- docker-install.md
|   |-- errors.md
|   |-- filesystem-contract.md
|   |-- getting-started.md
|   |-- image-compression.md
|   |-- index.md
|   |-- integration-guide.md
|   |-- langchain.md
|   |-- LATENCY_BENCHMARKS.md
|   |-- learn.md
|   |-- LIMITATIONS.md
|   |-- macos-deployment.md
|   |-- mcp.md
|   |-- memory.md
|   |-- metrics.md
|   |-- network-diff-capture.md
|   |-- persistent-installs.md
|   |-- proxy.md
|   |-- quickstart.md
|   |-- sdk.md
|   |-- shared-context.md
|   |-- strands.md
|   |-- text-compression.md
|   |-- transforms.md
|   |-- troubleshooting.md
|   |-- typescript-sdk.md
|   +-- vertex.md
|-- .actrc
|-- .actrc.local.example
|-- .changelog.md
|-- .commitlintrc.json
|-- .dockerignore
|-- .env.act.example
|-- .env.example
|-- .git-blame-ignore-revs
|-- .gitattributes
|-- .gitguardian.yaml
|-- .gitignore
|-- .pre-commit-config.yaml
|-- .release-please-config.json
|-- .release-please-manifest.json
|-- Cargo.toml
|-- CHANGELOG.md
|-- claude_analysis_ttl.py
|-- CODE_OF_CONDUCT.md
|-- codecov.yml
|-- CONTRIBUTING.md
|-- deny.toml
|-- docker-bake.hcl
|-- docker-compose.yml
|-- Dockerfile
|-- ENTERPRISE.md
|-- headroom_learn.gif (14.5MB)
|-- Headroom-2.gif (5.4MB)
|-- headroom-savings.png (1.1MB)
|-- HeadroomDemo-Fast.gif (4.4MB)
|-- LICENSE
|-- llms.txt
|-- Makefile
|-- mkdocs.yml
|-- NOTICE
|-- PR.md
|-- pyproject.toml
|-- README.md
|-- RUST_DEV.md
|-- rust-toolchain.toml
|-- SECURITY.md
+-- TESTING-copilot-subscription.md
```

## Root Files

| File | Description |
|------|-------------|
| `.env.act.example` |  |
| `.env.example` | Env variable template |
| `.gitignore` | Git ignore rules |
| `CHANGELOG.md` | Changelog |
| `CODE_OF_CONDUCT.md` |  |
| `CONTRIBUTING.md` | Contributing guide |
| `Cargo.lock` |  |
| `Cargo.toml` | Rust config & dependencies |
| `Dockerfile` | Docker image build |
| `ENTERPRISE.md` |  |
| `Headroom-2.gif` |  |
| `HeadroomDemo-Fast.gif` |  |
| `LICENSE` | Open source license |
| `Makefile` | Build automation |
| `NOTICE` |  |
| `PR.md` |  |
| `README.md` | Project documentation |
| `RUST_DEV.md` |  |
| `SECURITY.md` | Security policy |
| `TESTING-copilot-subscription.md` |  |
| `claude_analysis_ttl.py` |  |
| `codecov.yml` |  |
| `deny.toml` |  |
| `docker-bake.hcl` |  |
| `docker-compose.yml` | Docker Compose config |
| `headroom-savings.png` |  |
| `headroom_learn.gif` |  |
| `llms.txt` |  |
| `mkdocs.yml` |  |
| `pyproject.toml` | Python project config |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.claude-plugin/` |  |
| `.devcontainer/` |  |
| `.github/` | GitHub Actions / templates |
| `REALIGNMENT/` |  |
| `benchmarks/` | Benchmarks |
| `crates/` |  |
| `docker/` | Docker config |
| `docs/` | Documentation |
| `e2e/` |  |
| `examples/` | Examples |
| `headroom/` |  |
| `plugins/` | Plugins |
| `scripts/` | Scripts / tooling |
| `sdk/` |  |
| `sql/` |  |
| `tests/` | Test files |
| `wiki/` |  |

---

*Auto-generated by scripts/analyze-repo.mjs*