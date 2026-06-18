# iptv Project Overview

> Source: https://github.com/iptv-org/iptv
> Cloned: 2026-06-18
> License: MIT

---

## What is this project?

**iptv** -- Collection of publicly available IPTV (Internet Protocol television) channels from all over the world.

### README Summary

```
# IPTV [![update](https://github.com/iptv-org/iptv/actions/workflows/update.yml/badge.svg)](https://github.com/iptv-org/iptv/actions/workflows/update.yml)

Collection of publicly available IPTV (Internet Protocol television) channels from all over the world.

## Table of contents

- 🚀 [How to use?](#how-to-use)
- 📺 [Playlists](#playlists)
- 🗓 [EPG](#epg)
- 🗄 [Database](#database)
- 👨‍💻 [API](#api)
- 📚 [Resources](#resources)
- 💬 [Discussions](#discussions)
- ❓ [FAQ](#faq)
- 🛠 [Contribution](#contribution)
- ⚖ [Legal](#legal)
- © [License](#license)

## How to use?

Simply paste the link to one of the playlists into [any video player](https://github.com/iptv-org/awesome-iptv#apps) that supports live streaming and press _Open_.

![VLC Network Panel](https://github.com/iptv-org/iptv/raw/master/.readme/preview.png)

## Playlists

The main playlist containing all channels available in the repository can be found at:

```
https://iptv-org.github.io/iptv/index.m3u
```

Links to other playlists can be found in the [PLAYLISTS.md](PLAYLISTS.md) file.

## EPG

[Electronic Program Guide](https://en.wikipedia.org/wiki/Electronic_program_guide) for most of the channels can be downloaded using utilities published in the [iptv-org/epg](https://github.com/iptv-org/epg) repository.

## Database

... (see full README.md)
```

### Tech Stack

- **Project type**: Node.js/JavaScript/TypeScript, TypeScript
- **Files**: 536 | **Directories**: 54

## Directory Tree

```
iptv/
|-- .github/
|   |-- DISCUSSION_TEMPLATE/
|   |   +-- channel-search.yml
|   |-- ISSUE_TEMPLATE/
|   |   |-- 1_streams_add.yml
|   |   |-- 2_streams_edit.yml
|   |   |-- 3_streams_report.yml
|   |   |-- 5_bug-report.yml
|   |   |-- 6_copyright-claim.yml
|   |   +-- config.yml
|   |-- workflows/
|   |   |-- check.yml
|   |   |-- format.yml
|   |   +-- update.yml
|   |-- CODE_OF_CONDUCT.md
|   +-- FUNDING.yml
|-- .readme/
|   |-- .gitignore
|   |-- preview.png
|   +-- template.md
|-- scripts/
|   |-- commands/
|   |   |-- api/
|   |   |   +-- load.ts
|   |   |-- playlist/
|   |   |   |-- edit.ts
|   |   |   |-- export.ts
|   |   |   |-- format.ts
|   |   |   |-- generate.ts
|   |   |   |-- test.ts
|   |   |   |-- update.ts
|   |   |   +-- validate.ts
|   |   |-- readme/
|   |   |   +-- update.ts
|   |   +-- report/
|   |       +-- create.ts
|   |-- core/
|   |   |-- cliTable.ts
|   |   |-- dataSet.ts
|   |   |-- htmlTable.ts
|   |   |-- index.ts
|   |   |-- logParser.ts
|   |   |-- markdown.ts
|   |   |-- numberParser.ts
|   |   |-- playlistParser.ts
|   |   |-- proxyParser.ts
|   |   +-- streamTester.ts
|   |-- generators/
|   |   |-- categoriesGenerator.ts
|   |   |-- citiesGenerator.ts
|   |   |-- countriesGenerator.ts
|   |   |-- generator.ts
|   |   |-- index.ts
|   |   |-- indexCategoryGenerator.ts
|   |   |-- indexCountryGenerator.ts
|   |   |-- indexGenerator.ts
|   |   |-- indexLanguageGenerator.ts
|   |   |-- languagesGenerator.ts
|   |   |-- rawGenerator.ts
|   |   |-- regionsGenerator.ts
|   |   |-- sourcesGenerator.ts
|   |   +-- subdivisionsGenerator.ts
|   |-- models/
|   |   |-- discussion.ts
|   |   |-- index.ts
|   |   |-- issue.ts
|   |   |-- playlist.ts
|   |   +-- stream.ts
|   |-- tables/
|   |   |-- categoriesTable.ts
|   |   |-- countriesTable.ts
|   |   |-- index.ts
|   |   |-- languagesTable.ts
|   |   |-- regionsTable.ts
|   |   +-- table.ts
|   |-- api.ts
|   |-- constants.ts
|   +-- utils.ts
|-- streams/
|   |-- ad.m3u
|   |-- ae.m3u
|   |-- af.m3u
|   |-- ag.m3u
|   |-- al.m3u
|   |-- am.m3u
|   |-- ao.m3u
|   |-- ar.m3u
|   |-- at_pluto.m3u
|   |-- at_samsung.m3u
|   |-- at.m3u
|   |-- au_samsung.m3u
|   |-- au.m3u
|   |-- aw.m3u
|   |-- az.m3u
|   |-- ba_morescreens.m3u
|   |-- ba.m3u
|   |-- bb.m3u
|   |-- bd.m3u
|   |-- be_samsung.m3u
|   |-- be.m3u
|   |-- bf.m3u
|   |-- bg.m3u
|   |-- bh.m3u
|   |-- bi.m3u
|   |-- bj.m3u
|   |-- bm.m3u
|   |-- bn.m3u
|   |-- bo.m3u
|   |-- bq.m3u
|   |-- br_pluto.m3u
|   |-- br_samsung.m3u
|   |-- br.m3u
|   |-- bs.m3u
|   |-- bw.m3u
|   |-- by.m3u
|   |-- bz_nexgen.m3u
|   |-- bz.m3u
|   |-- ca_pluto.m3u
|   |-- ca_samsung.m3u
|   |-- ca_stingray.m3u
|   |-- ca.m3u
|   |-- cd.m3u
|   |-- cf.m3u
|   |-- cg.m3u
|   |-- ch_pluto.m3u
|   |-- ch_samsung.m3u
|   |-- ch.m3u
|   |-- ci.m3u
|   |-- cl.m3u
|   |-- cm.m3u
|   |-- cn_112114.m3u
|   |-- cn_cctv.m3u
|   |-- cn_cgtn.m3u
|   |-- cn_yeslivetv.m3u
|   |-- cn.m3u
|   |-- co.m3u
|   |-- cr.m3u
|   |-- cu.m3u
|   +-- cv.m3u
|   ... (truncated, 264 more)
|-- tests/
|   |-- __data__/
|   |   |-- expected/
|   |   |   |-- playlist_export/
|   |   |   |   ...
|   |   |   |-- playlist_format/
|   |   |   |   ...
|   |   |   |-- playlist_generate/
|   |   |   |   ...
|   |   |   |-- playlist_test/
|   |   |   |   ...
|   |   |   |-- playlist_update/
|   |   |   |   ...
|   |   |   +-- readme_update/
|   |   |       ...
|   |   |-- input/
|   |   |   |-- data/
|   |   |   |   ...
|   |   |   |-- playlist_edit/
|   |   |   |   ...
|   |   |   |-- playlist_export/
|   |   |   |   ...
|   |   |   |-- playlist_format/
|   |   |   |   ...
|   |   |   |-- playlist_generate/
|   |   |   |   ...
|   |   |   |-- playlist_test/
|   |   |   |   ...
|   |   |   |-- playlist_update/
|   |   |   |   ...
|   |   |   |-- playlist_validate/
|   |   |   |   ...
|   |   |   |-- readme_update/
|   |   |   |   ...
|   |   |   |-- report_create/
|   |   |   |   ...
|   |   |   |-- discussions.js
|   |   |   +-- issues.js
|   |   +-- .gitignore
|   +-- commands/
|       |-- playlist/
|       |   |-- edit.test.ts
|       |   |-- export.test.ts
|       |   |-- format.test.ts
|       |   |-- generate.test.ts
|       |   |-- test.test.ts
|       |   |-- update.test.ts
|       |   +-- validate.test.ts
|       |-- readme/
|       |   +-- update.test.ts
|       +-- report/
|           +-- create.test.ts
|-- .gitignore
|-- .prettierrc
|-- CONTRIBUTING.md
|-- eslint.config.mjs
|-- FAQ.md
|-- LICENSE
|-- m3u-linter.json
|-- package-lock.json
|-- package.json
|-- PLAYLISTS.md
|-- README.md
+-- tsconfig.json
```

## Root Files

| File | Description |
|------|-------------|
| `.gitignore` | Git ignore rules |
| `CONTRIBUTING.md` | Contributing guide |
| `FAQ.md` |  |
| `LICENSE` | Open source license |
| `PLAYLISTS.md` |  |
| `README.md` | Project documentation |
| `eslint.config.mjs` |  |
| `m3u-linter.json` |  |
| `package-lock.json` | Dependency lockfile |
| `package.json` | Node.js config & dependencies |
| `tsconfig.json` | TypeScript config |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.github/` | GitHub Actions / templates |
| `.readme/` |  |
| `scripts/` | Scripts / tooling |
| `streams/` |  |
| `tests/` | Test files |

## NPM Scripts

```json
{
  "act:check": "gh act pull_request -W .github/workflows/check.yml",
  "act:format": "gh act workflow_dispatch -W .github/workflows/format.yml",
  "act:update": "gh act workflow_dispatch -W .github/workflows/update.yml",
  "api:load": "tsx scripts/commands/api/load.ts",
  "playlist:format": "tsx scripts/commands/playlist/format.ts",
  "playlist:update": "tsx scripts/commands/playlist/update.ts",
  "playlist:generate": "tsx scripts/commands/playlist/generate.ts",
  "playlist:validate": "tsx scripts/commands/playlist/validate.ts",
  "playlist:lint": "npx m3u-linter -c m3u-linter.json",
  "playlist:test": "tsx scripts/commands/playlist/test.ts",
  "playlist:edit": "tsx scripts/commands/playlist/edit.ts",
  "playlist:export": "tsx scripts/commands/playlist/export.ts",
  "readme:update": "tsx scripts/commands/readme/update.ts",
  "report:create": "tsx scripts/commands/report/create.ts",
  "lint": "npx eslint \"scripts/**/*.{ts,js}\" \"tests/**/*.{ts,js}\"",
  "test": "jest --runInBand",
  "postinstall": "npm run api:load"
}
```

---

*Auto-generated by scripts/analyze-repo.mjs*