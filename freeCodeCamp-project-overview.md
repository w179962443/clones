# freeCodeCamp Project Overview

> Source: https://github.com/freeCodeCamp/freeCodeCamp
> Cloned: 2026-06-18
> v0.0.1 License: BSD-3-Clause

---

## What is this project?

**freeCodeCamp** -- The freeCodeCamp.org open-source codebase and curriculum

### README Summary

```
[![freeCodeCamp Social Banner](https://cdn.freecodecamp.org/platform/universal/fcc_banner_new.png)](https://www.freecodecamp.org/)

[![first-timers-only Friendly](https://img.shields.io/badge/first--timers--only-friendly-blue.svg)](https://www.firsttimersonly.com/)
[![Discord](https://img.shields.io/discord/692816967895220344?logo=discord&label=Discord&color=5865F2)](https://discord.gg/PRyKn3Vbay)
[![LFX Active Contributors](https://insights.linuxfoundation.org/api/badge/active-contributors?project=freecodecamp&repos=https://github.com/freeCodeCamp/freeCodeCamp)](https://insights.linuxfoundation.org/project/freecodecamp/repository/freecodecamp-freecodecamp)

## freeCodeCamp.org's open-source codebase and curriculum

[freeCodeCamp.org](https://www.freecodecamp.org) is a friendly community where you can learn to code for free. It is run by a [donor-supported 501(c)(3) charity](https://www.freecodecamp.org/donate) to help millions of busy adults transition into tech. Our community has already helped more than 100,000 people get their first developer job.

Our full-stack web development and machine learning curriculum is completely free and self-paced. We have thousands of interactive coding challenges to help you expand your skills.

## Table of Contents

- [Certifications](#certifications)
- [The Learning Platform](#the-learning-platform)
- [Reporting Bugs and Issues](#reporting-bugs-and-issues)
- [Reporting Security Issues and Responsible Disclosure](#reporting-security-issues-and-responsible-disclosure)
- [Contributing](#contributing)
- [Platform, Build and Deployment Status](#platform-build-and-deployment-status)
- [License](#license)

### Certifications

freeCodeCamp.org offers several free developer certifications that make up the [Full-Stack Developer Curriculum](https://www.freecodecamp.org/learn/full-stack-developer-v9/):

- [Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
- [JavaScript](https://www.freecodecamp.org/learn/javascript-v9/)
- [Front-End Development Libraries](https://www.freecodecamp.org/learn/front-end-development-libraries-v9/)
- [Python](https://www.freecodecamp.org/learn/python-v9/)
- [Relational Databases](https://www.freecodecamp.org/learn/relational-databases-v9/)
- [Back-End Development and APIs](https://www.freecodecamp.org/learn/back-end-development-and-apis-v9/)

Each of these certifications involves completing interactive lessons, workshops, labs, reviews, and quizzes. Throughout the certification, you'll need to complete 5 required projects to qualify for the exam. Once you pass the exam, then you can claim the certification.

freeCodeCamp.org also offers free language certifications designed around internationally recognized proficiency levels:

- [A2 English for Developers (Beta)](https://www.freecodecamp.org/learn/a2-english-for-developers/)
- [B1 English for Developers (Beta)](https://www.freecodecamp.org/learn/b1-english-for-developers/)
- [A1 Professional Spanish (Beta)](https://www.freecodecamp.org/learn/a1-professional-spanish/)
... (see full README.md)
```

### Tech Stack

- **Project type**: Node.js/JavaScript/TypeScript
- **Files**: 19336 | **Directories**: 1276

## Directory Tree

```
freeCodeCamp/
|-- .devcontainer/
|   |-- devcontainer.json
|   |-- docker-compose.yml
|   +-- README.md
|-- .github/
|   |-- .well-known/
|   |   +-- funding-manifest-urls
|   |-- actions/
|   |   +-- setup-turbo-cache/
|   |       +-- action.yml
|   |-- instructions/
|   |   +-- testing.instructions.md
|   |-- ISSUE_TEMPLATE/
|   |   |-- 01--issues-with-coding-challenges.yml
|   |   |-- 02--issues-with-software-on-platforms.yml
|   |   |-- 03--issues-with-content-on-articles-and-docs.yml
|   |   |-- 04--feature-request-for-freecodecamp-org-s-platforms.yml
|   |   +-- config.yml
|   |-- scripts/
|   |   +-- pr-guidelines/
|   |       |-- check-allow-list.js
|   |       |-- check-linked-issue.js
|   |       |-- check-pr-template.js
|   |       |-- fix-pr-title.js
|   |       +-- report-results.js
|   |-- workflows/
|   |   |-- crowdin-download.client-ui.yml
|   |   |-- crowdin-upload.client-ui.yml
|   |   |-- crowdin-upload.curriculum.yml
|   |   |-- curriculum-i18n-submodule.yml
|   |   |-- deploy-api.yml
|   |   |-- deploy-client.yml
|   |   |-- devcontainer-ci.yml
|   |   |-- docker-docr-cleanup.yml
|   |   |-- docker-docr.yml
|   |   |-- docker-ghcr.yml
|   |   |-- e2e-playwright.yml
|   |   |-- e2e-third-party.yml
|   |   |-- github-autoclose.yml
|   |   |-- github-labeler.yaml
|   |   |-- github-lock-closed-prs.yml
|   |   |-- github-no-i18n-via-prs.yml
|   |   |-- github-pr-guidelines.yml
|   |   |-- github-spam.yml
|   |   |-- i18n-validate-builds.yml
|   |   |-- i18n-validate-prs.yml
|   |   +-- node.js-tests.yml
|   |-- CODEOWNERS
|   |-- copilot-instructions.md
|   |-- FUNDING.yml
|   |-- labeler.yml
|   +-- PULL_REQUEST_TEMPLATE.md
|-- .husky/
|   +-- pre-commit
|-- api/
|   |-- __fixtures__/
|   |   |-- exam-environment-exam.ts
|   |   +-- exam.ts
|   |-- prisma/
|   |   |-- exam-creator.prisma
|   |   |-- exam-environment.prisma
|   |   +-- schema.prisma
|   |-- src/
|   |   |-- daily-coding-challenge/
|   |   |   |-- routes/
|   |   |   |   ...
|   |   |   |-- schemas/
|   |   |   |   ...
|   |   |   |-- utils/
|   |   |   |   ...
|   |   |   +-- README.md
|   |   |-- db/
|   |   |   |-- extensions.test.ts
|   |   |   +-- prisma.ts
|   |   |-- exam-environment/
|   |   |   |-- routes/
|   |   |   |   ...
|   |   |   |-- schemas/
|   |   |   |   ...
|   |   |   +-- utils/
|   |   |       ...
|   |   |-- plugins/
|   |   |   |-- __fixtures__/
|   |   |   |   ...
|   |   |   |-- mail-providers/
|   |   |   |   ...
|   |   |   |-- auth-dev.test.ts
|   |   |   |-- auth-dev.ts
|   |   |   |-- auth.test.ts
|   |   |   |-- auth.ts
|   |   |   |-- auth0.test.ts
|   |   |   |-- auth0.ts
|   |   |   |-- bouncer.test.ts
|   |   |   |-- bouncer.ts
|   |   |   |-- cookie-update.test.ts
|   |   |   |-- cookie-update.ts
|   |   |   |-- cookies.test.ts
|   |   |   |-- cookies.ts
|   |   |   |-- cors.test.ts
|   |   |   |-- cors.ts
|   |   |   |-- csrf.test.ts
|   |   |   |-- csrf.ts
|   |   |   |-- error-handling.test.ts
|   |   |   |-- error-handling.ts
|   |   |   |-- growth-book.test.ts
|   |   |   |-- growth-book.ts
|   |   |   |-- mailer.test.ts
|   |   |   |-- mailer.ts
|   |   |   |-- not-found.test.ts
|   |   |   |-- not-found.ts
|   |   |   |-- redirect-with-message.test.ts
|   |   |   |-- redirect-with-message.ts
|   |   |   |-- security.ts
|   |   |   +-- shadow-capture.ts
|   |   |-- routes/
|   |   |   |-- helpers/
|   |   |   |   ...
|   |   |   |-- protected/
|   |   |   |   ...
|   |   |   +-- public/
|   |   |       ...
|   |   |-- schemas/
|   |   |   |-- certificate/
|   |   |   |   ...
|   |   |   |-- challenge/
|   |   |   |   ...
|   |   |   |-- deprecated/
|   |   |   |   ...
|   |   |   |-- donate/
|   |   |   |   ...
|   |   |   |-- email-subscription/
|   |   |   |   ...
|   |   |   |-- sentry/
|   |   |   |   ...
|   |   |   |-- settings/
|   |   |   |   ...
|   |   |   |-- signout/
|   |   |   |   ...
|   |   |   |-- socrates/
|   |   |   |   ...
|   |   |   |-- user/
|   |   |   |   ...
|   |   |   |-- users/
|   |   |   |   ...
|   |   |   +-- types.ts
|   |   |-- utils/
|   |   |   |-- allowed-origins.ts
|   |   |   |-- common-challenge-functions.ts
|   |   |   |-- create-user.ts
|   |   |   |-- drip-campaign.test.ts
|   |   |   |-- drip-campaign.ts
|   |   |   |-- email-templates.ts
|   |   |   |-- env.ts
|   |   |   |-- error-formatting.ts
|   |   |   |-- exam-schemas.ts
|   |   |   |-- exam-types.ts
|   |   |   |-- exam.test.ts
|   |   |   |-- exam.ts
|   |   |   |-- get-challenges.test.ts
|   |   |   |-- get-challenges.ts
|   |   |   |-- ids.ts
|   |   |   |-- index.test.ts
|   |   |   |-- index.ts
|   |   |   |-- logger.ts
|   |   |   |-- normalize.test.ts
|   |   |   |-- normalize.ts
|   |   |   |-- progress.test.ts
|   |   |   |-- progress.ts
|   |   |   |-- redirection.test.ts
|   |   |   |-- redirection.ts
|   |   |   |-- tokens.test.ts
|   |   |   |-- tokens.ts
|   |   |   |-- validate-donation.test.ts
|   |   |   |-- validate-donation.ts
|   |   |   |-- validation.test.ts
|   |   |   +-- validation.ts
|   |   |-- app.ts
|   |   |-- instrument.ts
|   |   |-- reset.d.ts
|   |   |-- schema.test.ts
|   |   |-- schemas.ts
|   |   |-- server.test.ts
|   |   +-- server.ts
|   |-- tools/
|   |   +-- exam-environment/
|   |       |-- seed/
|   |       |   ...
|   |       +-- test/
|   |           ...
|   |-- .gitignore
|   |-- .lintstagedrc.mjs
|   |-- eslint.config.js
|   |-- package.json
|   |-- prisma.config.ts
|   |-- tsconfig.build.json
|   |-- tsconfig.json
|   |-- turbo.json
|   |-- vitest.utils.test.ts
|   +-- vitest.utils.ts
|-- client/
|   |-- __mocks__/
|   |   |-- gatsby.ts
|   |   |-- react-i18next.js
|   |   +-- react-spinkit.tsx
|   |-- config/
|   |   |-- analytics-settings.ts
|   |   |-- cert-and-project-map.test.ts
|   |   |-- cert-and-project-map.ts
|   |   |-- growthbook-features-default.json
|   |   +-- misc.ts
|   |-- i18n/
|   |   |-- locales/
|   |   |   |-- chinese/
|   |   |   |   ...
|   |   |   |-- chinese-traditional/
|   |   |   |   ...
|   |   |   |-- english/
|   |   |   |   ...
|   |   |   |-- espanol/
|   |   |   |   ...
|   |   |   |-- german/
|   |   |   |   ...
|   |   |   |-- italian/
|   |   |   |   ...
|   |   |   |-- japanese/
|   |   |   |   ...
|   |   |   |-- korean/
|   |   |   |   ...
|   |   |   |-- portuguese/
|   |   |   |   ...
|   |   |   |-- swahili/
|   |   |   |   ...
|   |   |   +-- ukrainian/
|   |   |       ...
|   |   |-- config-for-tests.ts
|   |   |-- config.js
|   |   |-- locales.test.ts
|   |   +-- schema-validation.ts
|   |-- src/
|   |   |-- __tests__/
|   |   |   +-- integration/
|   |   |       ...
|   |   |-- analytics/
|   |   |   |-- __mocks__/
|   |   |   |   ...
|   |   |   |-- call-ga.ts
|   |   |   +-- index.ts
|   |   |-- assets/
|   |   |   |-- icons/
|   |   |   |   ...
|   |   |   |-- images/
|   |   |   |   ...
|   |   |   |-- chapter-icon.tsx
|   |   |   +-- superblock-icon.tsx
|   |   |-- client-only-routes/
|   |   |   |-- show-certification.tsx
|   |   |   |-- show-daily-coding-challenge.tsx
|   |   |   |-- show-profile-or-four-oh-four.tsx
|   |   |   |-- show-project-links.tsx
|   |   |   |-- show-settings.css
|   |   |   |-- show-settings.test.tsx
|   |   |   |-- show-settings.tsx
|   |   |   |-- show-unsubscribed.tsx
|   |   |   |-- show-update-email.css
|   |   |   |-- show-update-email.tsx
|   |   |   |-- show-user.test.tsx
|   |   |   +-- show-user.tsx
|   |   |-- components/
|   |   |   |-- archived-warning/
|   |   |   |   ...
|   |   |   |-- daily-coding-challenge/
|   |   |   |   ...
|   |   |   |-- Donation/
|   |   |   |   ...
|   |   |   |-- Flash/
|   |   |   |   ...
|   |   |   |-- Footer/
|   |   |   |   ...
|   |   |   |-- formHelpers/
|   |   |   |   ...
|   |   |   |-- FourOhFour/
|   |   |   |   ...
|   |   |   |-- growth-book/
|   |   |   |   ...
|   |   |   |-- Header/
|   |   |   |   ...
|   |   |   |-- helpers/
|   |   |   |   ...
|   |   |   |-- Intro/
|   |   |   |   ...
|   |   |   |-- landing/
|   |   |   |   ...
|   |   |   |-- layouts/
|   |   |   |   ...
|   |   |   |-- Map/
|   |   |   |   ...
|   |   |   |-- OfflineWarning/
|   |   |   |   ...
|   |   |   |-- profile/
|   |   |   |   ...
|   |   |   |-- Progress/
|   |   |   |   ...
|   |   |   |-- search/
|   |   |   |   ...
|   |   |   |-- seo/
|   |   |   |   ...
|   |   |   |-- settings/
|   |   |   |   ...
|   |   |   |-- share/
|   |   |   |   ...
|   |   |   |-- sidebar-panel/
|   |   |   |   ...
|   |   |   |-- signout-modal/
|   |   |   |   ...
|   |   |   |-- solution-display-widget/
|   |   |   |   ...
|   |   |   |-- SolutionViewer/
|   |   |   |   ...
|   |   |   |-- staging-warning-modal/
|   |   |   |   ...
|   |   |   |-- app-mount-notifier.test.tsx
|   |   |   |-- app-mount-notifier.tsx
|   |   |   |-- catalog-item.tsx
|   |   |   |-- create-github-link.test.ts
|   |   |   |-- create-github-link.ts
|   |   |   |-- create-language-redirect.test.ts
|   |   |   |-- create-language-redirect.ts
|   |   |   |-- create-redirect.ts
|   |   |   |-- email-options.tsx
|   |   |   |-- redirect-daily-challenge-archive.tsx
|   |   |   |-- redirect-home.ts
|   |   |   +-- webmanifest.tsx
|   |   |-- pages/
|   |   |   |-- certification/
|   |   |   |   ...
|   |   |   |-- challenges/
|   |   |   |   ...
|   |   |   |-- learn/
|   |   |   |   ...
|   |   |   |-- settings/
|   |   |   |   ...
|   |   |   |-- status/
|   |   |   |   ...
|   |   |   |-- unsubscribed/
|   |   |   |   ...
|   |   |   |-- user/
|   |   |   |   ...
|   |   |   |-- [maybeUser].tsx
|   |   |   |-- 404.tsx
|   |   |   |-- blocked.test.tsx
|   |   |   |-- blocked.tsx
|   |   |   |-- catalog.css
|   |   |   |-- catalog.test.tsx
|   |   |   |-- catalog.tsx
|   |   |   |-- challenges.test.tsx
|   |   |   |-- donate.tsx
|   |   |   |-- email-sign-up.tsx
|   |   |   |-- index.tsx
|   |   |   |-- learn.tsx
|   |   |   |-- supporters.tsx
|   |   |   |-- update-email.tsx
|   |   |   +-- update-stripe-card.tsx
|   |   |-- redux/
|   |   |   |-- settings/
|   |   |   |   ...
|   |   |   |-- action-types.js
|   |   |   |-- actions.ts
|   |   |   |-- app-mount-saga.js
|   |   |   |-- create-store.ts
|   |   |   |-- donation-saga.js
|   |   |   |-- donation-saga.test.js
|   |   |   |-- error-saga.js
|   |   |   |-- failed-updates-epic.js
|   |   |   |-- failed-updates-epic.test.js
|   |   |   |-- fetch-user-saga.js
|   |   |   |-- hard-go-to-epic.js
|   |   |   |-- index.js
|   |   |   |-- ms-username-saga.js
|   |   |   |-- prop-types.ts
|   |   |   |-- remove-module-challenges.test.js
|   |   |   |-- report-user-saga.js
|   |   |   |-- root-epic.ts
|   |   |   |-- root-reducer.ts
|   |   |   |-- root-saga.ts
|   |   |   |-- save-challenge-saga.js
|   |   |   |-- selectors.js
|   |   |   |-- session-completed-challenges.js
|   |   |   |-- show-cert-saga.js
|   |   |   |-- survey-saga.js
|   |   |   |-- theme-saga.js
|   |   |   |-- theme-saga.test.js
|   |   |   |-- types.ts
|   |   |   |-- update-complete-epic.js
|   |   |   +-- user-token-saga.js
|   |   |-- services/
|   |   |   +-- curriculum-data.ts
|   |   |-- templates/
|   |   |   |-- Challenges/
|   |   |   |   ...
|   |   |   +-- Introduction/
|   |   |       ...
|   |   |-- utils/
|   |   |   |-- __fixtures__/
|   |   |   |   ...
|   |   |   |-- __mocks__/
|   |   |   |   ...
|   |   |   |-- tone/
|   |   |   |   ...
|   |   |   |-- ajax.ts
|   |   |   |-- algolia-locale-setup.ts
|   |   |   |-- analytics-strings.test.ts
|   |   |   |-- analytics-strings.ts
|   |   |   |-- challenge-request-helpers.ts
|   |   |   |-- create-types.test.ts
|   |   |   |-- create-types.ts
|   |   |   |-- curriculum-layout.ts
|   |   |   |-- daily-coding-challenge-validator.ts
|   |   |   |-- error-messages.ts
|   |   |   |-- fire-confetti.ts
|   |   |   |-- format-seconds.ts
|   |   |   |-- format.js
|   |   |   |-- format.test.ts
|   |   |   |-- get-completion-percentage.test.ts
|   |   |   |-- get-completion-percentage.ts
|   |   |   |-- get-words.ts
|   |   |   |-- growthbook-cookie.test.ts
|   |   |   |-- growthbook-cookie.ts
|   |   |   |-- handled-error.test.ts
|   |   |   |-- handled-error.ts
|   |   |   |-- index.ts
|   |   |   |-- is-a-cert.ts
|   |   |   |-- is-contained.test.ts
|   |   |   |-- is-contained.ts
|   |   |   |-- math-jax.ts
|   |   |   |-- path-parsers.test.ts
|   |   |   |-- path-parsers.ts
|   |   |   |-- random-between.ts
|   |   |   |-- replace-apple-quotes.test.ts
|   |   |   |-- replace-apple-quotes.ts
|   |   |   |-- report-error.ts
|   |   |   |-- script-loaders.ts
|   |   |   |-- scrollbar-width.ts
|   |   |   |-- session-storage.test.ts
|   |   |   |-- session-storage.ts
|   |   |   |-- solution-display-type.test.ts
|   |   |   |-- solution-display-type.ts
|   |   |   |-- stripe.ts
|   |   |   |-- to-learn-path.test.ts
|   |   |   |-- to-learn-path.ts
|   |   |   |-- version.test.ts
|   |   |   +-- version.ts
|   |   |-- declarations.d.ts
|   |   |-- html.tsx
|   |   |-- i18next.d.ts
|   |   +-- reset.d.ts
|   |-- static/
|   |   |-- fonts/
|   |   |   |-- hack-zeroslash/
|   |   |   |   ...
|   |   |   |-- lato/
|   |   |   |   ...
|   |   |   |-- noto-sans-arabic/
|   |   |   |   ...
|   |   |   |-- noto-sans-japanese/
|   |   |   |   ...
|   |   |   |-- glyphicons-halflings-regular.eot
|   |   |   |-- glyphicons-halflings-regular.svg
|   |   |   |-- glyphicons-halflings-regular.ttf
|   |   |   |-- glyphicons-halflings-regular.woff
|   |   |   +-- glyphicons-halflings-regular.woff2
|   |   |-- icons/
|   |   |   |-- icon-144x144.png
|   |   |   |-- icon-192x192.png
|   |   |   |-- icon-256x256.png
|   |   |   |-- icon-384x384.png
|   |   |   |-- icon-48x48.png
|   |   |   |-- icon-512x512.png
|   |   |   |-- icon-72x72.png
|   |   |   +-- icon-96x96.png
|   |   |-- json/
|   |   |   +-- cats.json
|   |   |-- the-fastest-web-page-on-the-internet/
|   |   |   +-- index.html
|   |   |-- favicon-32x32.png
|   |   |-- funding.json
|   |   |-- manifest.webmanifest
|   |   +-- python-input-sw.js
|   |-- tools/
|   |   |-- external-curriculum/
|   |   |   |-- build-external-curricula-data-v2.test.ts
|   |   |   |-- build-external-curricula-data-v2.ts
|   |   |   |-- build.ts
|   |   |   +-- external-data-schema-v2.ts
|   |   |-- schema/
|   |   |   +-- trending-schema.ts
|   |   |-- copy-browser-scripts.ts
|   |   |-- create-env.ts
|   |   |-- download-trending.ts
|   |   |-- generate-search-placeholder.test.ts
|   |   |-- generate-search-placeholder.ts
|   |   |-- get-curriculum.ts
|   |   |-- read-env.ts
|   |   +-- turbo-env.test.ts
|   |-- utils/
|   |   |-- __fixtures__/
|   |   |   +-- challenges.ts
|   |   |-- gatsby/
|   |   |   |-- challenge-page-creator.js
|   |   |   |-- index.js
|   |   |   |-- layout-selector.test.tsx
|   |   |   |-- layout-selector.tsx
|   |   |   |-- page-loading.ts
|   |   |   +-- path-prefix.js
|   |   |-- build-challenges.js
|   |   |-- declarations.d.ts
|   |   |-- index.ts
|   |   |-- sort-challengefiles.test.ts
|   |   |-- sort-challengefiles.ts
|   |   |-- tags.tsx
|   |   +-- test-utils.tsx
|   |-- .babelrc.js
|   |-- .gitignore
|   |-- .lintstagedrc.mjs
|   |-- eslint.config.mjs
|   |-- gatsby-browser.tsx
|   |-- gatsby-config.ts
|   |-- gatsby-node.ts
|   |-- gatsby-ssr.tsx
|   |-- package.json
|   |-- postcss.config.js
|   |-- schema.gql
|   |-- tailwind.config.js
|   |-- tsconfig.json
|   |-- turbo.json
|   |-- vitest-setup.js
|   +-- vitest.config.js
|-- curriculum/
|   |-- __fixtures__/
|   |   |-- chinese/
|   |   |   |-- challenge-js-comments.md
|   |   |   +-- challenge.md
|   |   |-- dictionaries/
|   |   |   |-- chinese/
|   |   |   |   ...
|   |   |   |-- english/
|   |   |   |   ...
|   |   |   +-- spanish/
|   |   |       ...
|   |   |-- english/
|   |   |   |-- challenge-html-comments.md
|   |   |   |-- challenge-js-comments.md
|   |   |   |-- challenge-jsx-comments.md
|   |   |   +-- challenge.md
|   |   |-- incomplete-dicts/
|   |   |   |-- chinese/
|   |   |   |   ...
|   |   |   |-- english/
|   |   |   |   ...
|   |   |   +-- spanish/
|   |   |       ...
|   |   |-- combined-html-comments.md
|   |   |-- combined-js-comments.md
|   |   |-- combined-jsx-comments.md
|   |   +-- combined.md
|   |-- challenges/
|   |   |-- english/
|   |   |   |-- blocks/
|   |   |   |   ...
|   |   |   +-- certifications/
|   |   |       ...
|   |   +-- .markdownlint.yaml
|   |-- dictionaries/
|   |   +-- english/
|   |       |-- comments-to-not-translate.json
|   |       +-- comments.json
|   |-- i18n-curriculum/
|   |-- licenses/
|   |   +-- the-odin-project.txt
|   |-- schema/
|   |   |-- __snapshots__/
|   |   |   +-- challenge-schema.test.mjs.snap
|   |   |-- challenge-schema.js
|   |   |-- challenge-schema.test.mjs
|   |   |-- curriculum-schema.js
|   |   |-- intro-schema.js
|   |   |-- intro-schema.test.mjs
|   |   |-- meta-schema.js
|   |   |-- scene-assets.js
|   |   +-- superblock-structure-schema.js
|   |-- src/
|   |   |-- challenge-auditor/
|   |   |   +-- index.ts
|   |   |-- generate/
|   |   |   +-- build-curriculum.ts
|   |   |-- test/
|   |   |   |-- stubs/
|   |   |   |   ...
|   |   |   |-- utils/
|   |   |   |   ...
|   |   |   |-- daily-challenges.test.js
|   |   |   |-- test-challenges.js
|   |   |   |-- vitest-global-setup.mjs
|   |   |   |-- vitest-setup.mjs
|   |   |   +-- vitest.config.mjs
|   |   |-- build-certification.test.js
|   |   |-- build-certification.ts
|   |   |-- build-curriculum.test.js
|   |   |-- build-curriculum.ts
|   |   |-- build-superblock.test.js
|   |   |-- build-superblock.ts
|   |   |-- config.ts
|   |   |-- file-handler.ts
|   |   |-- filter.test.js
|   |   |-- filter.ts
|   |   |-- get-challenges.test.js
|   |   |-- get-challenges.ts
|   |   |-- lint-localized.ts
|   |   |-- reset.d.ts
|   |   |-- super-order.test.ts
|   |   +-- super-order.ts
|   |-- structure/
|   |   |-- blocks/
|   |   |   |-- add-logic-to-c-sharp-console-applications.json
|   |   |   |-- advanced-node-and-express.json
|   |   |   |-- advanced-oop-concepts.json
|   |   |   |-- advanced-trig-conics.json
|   |   |   |-- algorithms-in-code.json
|   |   |   |-- algorithms.json
|   |   |   |-- angles-and-circular-motion.json
|   |   |   |-- applied-accessibility.json
|   |   |   |-- applied-visual-design.json
|   |   |   |-- back-end-development-and-apis-projects.json
|   |   |   |-- basic-algorithm-scripting.json
|   |   |   |-- basic-css.json
|   |   |   |-- basic-data-structures.json
|   |   |   |-- basic-html-and-html5.json
|   |   |   |-- basic-javascript.json
|   |   |   |-- basic-node-and-express.json
|   |   |   |-- bootstrap.json
|   |   |   |-- build-a-budget-app-project.json
|   |   |   |-- build-a-cash-register-project.json
|   |   |   |-- build-a-celestial-bodies-database-project.json
|   |   |   |-- build-a-data-graph-explorer-project.json
|   |   |   |-- build-a-financial-calculator-project.json
|   |   |   |-- build-a-graphing-calculator-project.json
|   |   |   |-- build-a-multi-function-calculator-project.json
|   |   |   |-- build-a-number-guessing-game-project.json
|   |   |   |-- build-a-palindrome-checker-project.json
|   |   |   |-- build-a-periodic-table-database-project.json
|   |   |   |-- build-a-personal-portfolio-webpage-project.json
|   |   |   |-- build-a-polygon-area-calculator-project.json
|   |   |   |-- build-a-probability-calculator-project.json
|   |   |   |-- build-a-product-landing-page-project.json
|   |   |   |-- build-a-roman-numeral-converter-project.json
|   |   |   |-- build-a-salon-appointment-scheduler-project.json
|   |   |   |-- build-a-survey-form-project.json
|   |   |   |-- build-a-technical-documentation-page-project.json
|   |   |   |-- build-a-telephone-number-validator-project.json
|   |   |   |-- build-a-time-calculator-project.json
|   |   |   |-- build-a-tribute-page-project.json
|   |   |   |-- build-a-world-cup-database-project.json
|   |   |   |-- build-an-arithmetic-formatter-project.json
|   |   |   |-- build-an-rpg-creature-search-app-project.json
|   |   |   |-- build-three-math-games-project.json
|   |   |   |-- college-algebra-with-python-conclusion.json
|   |   |   |-- control-flow-and-functions-in-python.json
|   |   |   |-- core-primitives-in-python.json
|   |   |   |-- create-and-run-simple-c-sharp-console-applications.json
|   |   |   |-- create-methods-in-c-sharp-console-applications.json
|   |   |   |-- css-flexbox.json
|   |   |   |-- css-grid.json
|   |   |   |-- daily-coding-challenges-javascript.json
|   |   |   |-- daily-coding-challenges-python.json
|   |   |   |-- data-analysis-with-python-course.json
|   |   |   |-- data-analysis-with-python-projects.json
|   |   |   |-- data-structures.json
|   |   |   |-- data-visualization-projects.json
|   |   |   |-- data-visualization-with-d3.json
|   |   |   |-- debug-c-sharp-console-applications.json
|   |   |   |-- debugging.json
|   |   |   |-- designing-reliable-rag-systems.json
|   |   |   +-- dictionaries-and-loops.json
|   |   |   ... (truncated, 964 more)
|   |   |-- superblocks/
|   |   |   |-- a1-professional-chinese.json
|   |   |   |-- a1-professional-spanish.json
|   |   |   |-- a2-english-for-developers.json
|   |   |   |-- a2-professional-chinese.json
|   |   |   |-- a2-professional-spanish.json
|   |   |   |-- absolute-and-relative-units.json
|   |   |   |-- attribute-selectors.json
|   |   |   |-- b1-english-for-developers.json
|   |   |   |-- back-end-development-and-apis-v9.json
|   |   |   |-- back-end-development-and-apis.json
|   |   |   |-- basic-css.json
|   |   |   |-- basic-html.json
|   |   |   |-- coding-interview-prep.json
|   |   |   |-- college-algebra-with-python.json
|   |   |   |-- computer-basics.json
|   |   |   |-- css-and-accessibility.json
|   |   |   |-- css-animations.json
|   |   |   |-- css-box-model.json
|   |   |   |-- css-colors.json
|   |   |   |-- css-flexbox.json
|   |   |   |-- css-grid.json
|   |   |   |-- css-positioning.json
|   |   |   |-- css-typography.json
|   |   |   |-- css-variables.json
|   |   |   |-- data-analysis-with-python.json
|   |   |   |-- data-visualization.json
|   |   |   |-- design-for-developers.json
|   |   |   |-- dev-playground.json
|   |   |   |-- foundational-c-sharp-with-microsoft.json
|   |   |   |-- front-end-development-libraries-v9.json
|   |   |   |-- front-end-development-libraries.json
|   |   |   |-- full-stack-developer-v9.json
|   |   |   |-- full-stack-open.json
|   |   |   |-- html-and-accessibility.json
|   |   |   |-- html-forms-and-tables.json
|   |   |   |-- information-security.json
|   |   |   |-- introduction-functions-in-javascript.json
|   |   |   |-- introduction-to-algorithms-and-data-structures.json
|   |   |   |-- introduction-to-arrays-in-javascript.json
|   |   |   |-- introduction-to-asynchronous-javascript.json
|   |   |   |-- introduction-to-bash.json
|   |   |   |-- introduction-to-booleans-and-numbers-in-javascript.json
|   |   |   |-- introduction-to-dates-in-javascript.json
|   |   |   |-- introduction-to-functional-programming-with-javascript.json
|   |   |   |-- introduction-to-git-and-github.json
|   |   |   |-- introduction-to-higher-order-functions-and-callbacks-in-javascript.json
|   |   |   |-- introduction-to-javascript-and-accessibility.json
|   |   |   |-- introduction-to-javascript-classes.json
|   |   |   |-- introduction-to-linear-data-structures-in-python.json
|   |   |   |-- introduction-to-loops-in-javascript.json
|   |   |   |-- introduction-to-maps-and-sets-in-javascript.json
|   |   |   |-- introduction-to-nano.json
|   |   |   |-- introduction-to-objects-in-javascript.json
|   |   |   |-- introduction-to-oop-in-python.json
|   |   |   |-- introduction-to-precalculus.json
|   |   |   |-- introduction-to-python-basics.json
|   |   |   |-- introduction-to-sql-and-postgresql.json
|   |   |   |-- introduction-to-variables-and-strings-in-javascript.json
|   |   |   |-- javascript-algorithms-and-data-structures-22.json
|   |   |   +-- javascript-algorithms-and-data-structures.json
|   |   |   ... (truncated, 38 more)
|   |   +-- curriculum.json
|   |-- .gitignore
|   |-- .lintstagedrc.mjs
|   |-- eslint.config.mjs
|   |-- package.json
|   |-- tsconfig.json
|   |-- turbo.json
|   |-- vitest.config.mjs
|   +-- vitest.tooling.config.mjs
|-- docker/
|   |-- api/
|   |   +-- Dockerfile
|   |-- devcontainer/
|   |   |-- docker-bake.hcl
|   |   +-- Dockerfile
|   |-- docker-compose.e2e.yml
|   +-- docker-compose.yml
|-- e2e/
|   |-- fixtures/
|   |   |-- donation/
|   |   |   +-- stripe.json
|   |   |-- algolia-eight-hits.json
|   |   |-- algolia-five-hits.json
|   |   |-- algolia-no-hits.json
|   |   |-- build-a-personal-portfolio-webpage.json
|   |   |-- js-ads-projects.json
|   |   |-- learn-basic-css-by-building-a-cafe-menu-15.json
|   |   |-- quiz-audio-fixture.json
|   |   |-- quiz-fixture.json
|   |   +-- tribute-page.json
|   |-- utils/
|   |   |-- add-growthbook-cookie.ts
|   |   |-- alerts.ts
|   |   |-- editor.ts
|   |   |-- email.ts
|   |   |-- logout.ts
|   |   |-- request.ts
|   |   |-- url.ts
|   |   +-- user-agent.ts
|   |-- .gitignore
|   |-- .lintstagedrc.mjs
|   |-- academic-honesty.spec.ts
|   |-- action-row.spec.ts
|   |-- archive.spec.ts
|   |-- backend.spec.ts
|   |-- block-navigation.spec.ts
|   |-- bread-crumb.spec.ts
|   |-- cert-username-case-navigation.spec.ts
|   |-- certification.spec.ts
|   |-- challenge-description.spec.ts
|   |-- challenge-reset-modal.spec.ts
|   |-- challenge-title.spec.ts
|   |-- challenge.spec.ts
|   |-- code-storage.spec.ts
|   |-- codeally.spec.ts
|   |-- coding-interview-prep-intro-page.spec.ts
|   |-- completed-project-preview.spec.ts
|   |-- completion-modal.spec.ts
|   |-- content-outline.spec.ts
|   |-- daily-coding-challenge.spec.ts
|   |-- delete-modal.spec.ts
|   |-- desktop-layout.spec.ts
|   |-- donate-page-default.spec.ts
|   |-- donate-page-donor.spec.ts
|   |-- donation-modal.spec.ts
|   |-- edit-profile-modal.spec.ts
|   |-- editor-tabs.spec.ts
|   |-- editor.spec.ts
|   |-- email-settings.spec.ts
|   |-- email-sign-up-alert.spec.ts
|   |-- eslint.config.mjs
|   |-- exam-results-modal.spec.ts
|   |-- exam-results.spec.ts
|   |-- exam-show-non-qualified.spec.ts
|   |-- exam-show-qualified.spec.ts
|   |-- exam-started-show.spec.ts
|   |-- exam-survey.spec.ts
|   |-- exam-token.spec.ts
|   |-- exit-exam-modal.spec.ts
|   |-- experience.spec.ts
|   |-- failed-updates.spec.ts
|   |-- fill-in-the-blanks.spec.ts
|   |-- finish-exam-modal.spec.ts
|   |-- flash.spec.ts
|   |-- footer.spec.ts
|   |-- form-helper.spec.ts
|   |-- full-stack-page.spec.ts
|   |-- global-setup.ts
|   |-- header.spec.ts
|   |-- help-button.spec.ts
|   |-- help-modal.spec.ts
|   |-- hotkeys.spec.ts
|   |-- iframe-script.spec.ts
|   |-- image-picture-check.spec.ts
|   |-- independent-lower-jaw.spec.ts
|   |-- interactive-editor.spec.ts
|   +-- internet-presence-settings.spec.ts
|   ... (truncated, 65 more)
|-- packages/
|   |-- challenge-builder/
|   |   |-- src/
|   |   |   |-- awaitable-messenger.ts
|   |   |   |-- build.test.ts
|   |   |   |-- build.ts
|   |   |   |-- builders.ts
|   |   |   |-- transformers.js
|   |   |   |-- transformers.test.js
|   |   |   |-- typescript-worker-handler.ts
|   |   |   |-- worker-executor.js
|   |   |   +-- worker-executor.test.js
|   |   |-- .gitignore
|   |   |-- .lintstagedrc.mjs
|   |   |-- eslint.config.js
|   |   |-- package.json
|   |   +-- tsconfig.json
|   |-- challenge-linter/
|   |   |-- src/
|   |   |   |-- fixtures/
|   |   |   |   ...
|   |   |   |-- linter/
|   |   |   |   ...
|   |   |   |-- cli.ts
|   |   |   |-- index.ts
|   |   |   +-- lint.test.js
|   |   |-- .gitignore
|   |   |-- .lintstagedrc.js
|   |   |-- cli.js
|   |   |-- eslint.config.js
|   |   |-- package.json
|   |   +-- tsconfig.json
|   |-- eslint-config/
|   |   |-- .lintstagedrc.js
|   |   |-- base.js
|   |   +-- package.json
|   +-- shared/
|       |-- src/
|       |   |-- config/
|       |   |   ...
|       |   +-- utils/
|       |       ...
|       |-- .gitignore
|       |-- .lintstagedrc.mjs
|       |-- eslint.config.js
|       |-- package.json
|       |-- tsconfig.json
|       +-- tsdown.config.js
|-- tools/
|   |-- challenge-editor/
|   |-- challenge-helper-scripts/
|   |   |-- helpers/
|   |   |   |-- create-project.test.ts
|   |   |   |-- create-project.ts
|   |   |   |-- get-arg-value.test.ts
|   |   |   |-- get-arg-value.ts
|   |   |   |-- get-base-meta.ts
|   |   |   |-- get-challenge-template.ts
|   |   |   |-- get-file-name.test.ts
|   |   |   |-- get-file-name.ts
|   |   |   |-- get-input-type.ts
|   |   |   |-- get-lang-from-superblock.ts
|   |   |   |-- get-last-step-file-number.ts
|   |   |   |-- get-project-info.test.ts
|   |   |   |-- get-project-info.ts
|   |   |   |-- get-step-template.test.ts
|   |   |   |-- get-step-template.ts
|   |   |   |-- insert-erms.test.ts
|   |   |   |-- insert-erms.ts
|   |   |   |-- new-challenge-prompts.ts
|   |   |   |-- new-task-prompts.ts
|   |   |   |-- parse-json.ts
|   |   |   |-- project-metadata.test.ts
|   |   |   |-- project-metadata.ts
|   |   |   |-- task-helpers.ts
|   |   |   |-- utils.test.ts
|   |   |   +-- utils.ts
|   |   |-- .lintstagedrc.mjs
|   |   |-- commands.ts
|   |   |-- create-daily-challenges.ts
|   |   |-- create-empty-steps.ts
|   |   |-- create-language-block.ts
|   |   |-- create-next-challenge.ts
|   |   |-- create-next-step.ts
|   |   |-- create-next-task.ts
|   |   |-- create-project.ts
|   |   |-- create-quiz.ts
|   |   |-- create-this-challenge.ts
|   |   |-- delete-challenge.ts
|   |   |-- delete-step.ts
|   |   |-- delete-task.ts
|   |   |-- eslint.config.mjs
|   |   |-- insert-challenge.ts
|   |   |-- insert-step.ts
|   |   |-- insert-task.ts
|   |   |-- package.json
|   |   |-- rename-block.ts
|   |   |-- rename-challenge-files.ts
|   |   |-- reorder-tasks.ts
|   |   |-- reset.d.ts
|   |   |-- tsconfig.json
|   |   |-- turbo.json
|   |   |-- update-challenge-order.ts
|   |   |-- update-step-titles.ts
|   |   |-- utils.test.ts
|   |   +-- utils.ts
|   |-- challenge-parser/
|   |   |-- parser/
|   |   |   |-- __fixtures__/
|   |   |   |   ...
|   |   |   |-- __snapshots__/
|   |   |   |   ...
|   |   |   |-- plugins/
|   |   |   |   ...
|   |   |   |-- tools/
|   |   |   |   ...
|   |   |   |-- index.acceptance.test.js
|   |   |   |-- index.d.ts
|   |   |   +-- index.js
|   |   |-- structure/
|   |   |   +-- blocks/
|   |   |       ...
|   |   |-- translation-parser/
|   |   |   |-- __fixtures__/
|   |   |   |   ...
|   |   |   |-- index.d.ts
|   |   |   |-- index.js
|   |   |   +-- index.test.js
|   |   |-- .lintstagedrc.mjs
|   |   |-- eslint.config.mjs
|   |   |-- package.json
|   |   +-- tsconfig.json
|   |-- client-plugins/
|   |   |-- browser-scripts/
|   |   |   |-- modules/
|   |   |   |   ...
|   |   |   |-- utils/
|   |   |   |   ...
|   |   |   |-- .gitignore
|   |   |   |-- .lintstagedrc.mjs
|   |   |   |-- copy-scripts.ts
|   |   |   |-- eslint.config.mjs
|   |   |   |-- index.d.ts
|   |   |   |-- package.json
|   |   |   |-- python-worker.ts
|   |   |   |-- sass-compile.ts
|   |   |   |-- test-runner.ts
|   |   |   |-- tsconfig.json
|   |   |   |-- typescript-worker.ts
|   |   |   +-- webpack.config.cjs
|   |   +-- gatsby-source-challenges/
|   |       |-- .lintstagedrc.mjs
|   |       |-- create-challenge-nodes.js
|   |       |-- eslint.config.mjs
|   |       |-- gatsby-node.js
|   |       +-- package.json
|   |-- daily-challenges/
|   |   |-- .lintstagedrc.mjs
|   |   |-- eslint.config.js
|   |   |-- helpers.ts
|   |   |-- package.json
|   |   |-- README.md
|   |   |-- sample.env
|   |   |-- seed-daily-challenges.ts
|   |   |-- tsconfig.json
|   |   +-- types.ts
|   +-- scripts/
|       |-- seed/
|       |   |-- __mocks__/
|       |   |   ...
|       |   |-- eslint.config.mjs
|       |   |-- package.json
|       |   |-- seed-demo-user.js
|       |   |-- seed-ms-username.js
|       |   |-- seed-surveys.js
|       |   +-- user-data.js (1.5MB)
|       |-- seed-exams/
|       |   |-- exams/
|       |   |   ...
|       |   |-- add-nano-ids.js
|       |   |-- create-exams.js
|       |   |-- eslint.config.mjs
|       |   |-- exam-schema.js
|       |   |-- package.json
|       |   +-- README.md
|       |-- move-bf.sh
|       |-- redirect-gen.ts
|       |-- sync-i18n.ts
|       +-- test_challenges.sh
|-- .dockerignore
|-- .editorconfig
|-- .gitattributes
|-- .gitignore
|-- .gitmodules
|-- .nvmrc
|-- .prettierignore
|-- .prettierrc
|-- .stylelintignore
|-- .stylelintrc.json
|-- knip.jsonc
|-- LICENSE.md
|-- package.json
|-- pnpm-lock.yaml
|-- pnpm-workspace.yaml
|-- README.md
|-- renovate.json
|-- sample.env
|-- tsconfig-base.json
+-- turbo.json
```

## Root Files

| File | Description |
|------|-------------|
| `.editorconfig` | Editor config |
| `.gitignore` | Git ignore rules |
| `LICENSE.md` |  |
| `README.md` | Project documentation |
| `knip.jsonc` |  |
| `package.json` | Node.js config & dependencies |
| `pnpm-lock.yaml` | pnpm lockfile |
| `pnpm-workspace.yaml` |  |
| `renovate.json` |  |
| `sample.env` |  |
| `tsconfig-base.json` |  |
| `turbo.json` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.devcontainer/` |  |
| `.github/` | GitHub Actions / templates |
| `.husky/` |  |
| `api/` | API endpoints |
| `client/` |  |
| `curriculum/` |  |
| `docker/` | Docker config |
| `e2e/` |  |
| `packages/` | Sub-packages / workspaces |
| `tools/` | Dev tools |

## NPM Scripts

```json
{
  "audit-challenges": "cd curriculum && pnpm audit-challenges",
  "analyze-bundle": "webpack-bundle-analyzer",
  "build": "turbo build",
  "build:client": "turbo -F=@freecodecamp/client build",
  "build:curriculum": "turbo -F=@freecodecamp/curriculum build",
  "build:api": "turbo -F=@freecodecamp/api build",
  "challenge-editor": "cd tools/challenge-editor && pnpm dev",
  "challenge-editor-setup": "git submodule update --init tools/challenge-editor && cd tools/challenge-editor && pnpm install",
  "clean": "npm-run-all -p clean:client clean:api clean:curriculum --serial clean:packages",
  "clean-and-develop": "pnpm run clean && pnpm install && pnpm run develop",
  "clean:api": "cd api && pnpm clean",
  "clean:client": "cd ./client && pnpm run clean",
  "clean:curriculum": "rm -rf ./curriculum/generated/curriculum.json",
  "clean:turbo": "find . -name '.turbo' -type d -prune -exec rm -rf '{}' +",
  "clean:packages": "find . -name 'node_modules' -type d -prune -exec rm -rf '{}' +",
  "create-new-project": "cd ./tools/challenge-helper-scripts/ && pnpm run create-project",
  "create-new-language-block": "cd ./tools/challenge-helper-scripts/ && pnpm run create-language-block",
  "create-new-quiz": "cd ./tools/challenge-helper-scripts/ && pnpm run create-quiz",
  "develop": "turbo develop",
  "develop:client": "cd ./client && turbo develop",
  "develop:api": "cd ./api && turbo develop",
  "format": "run-s format:eslint format:prettier",
  "format:eslint": "turbo lint -- --fix",
  "format:prettier": "prettier --write .",
  "i18n-sync": "tsx ./tools/scripts/sync-i18n.ts",
  "knip": "npx -y knip@5 --include files",
  "knip:all": "npx -y knip@5 ",
  "lint-root": "pnpm npm-run-all lint:*",
  "lint": "turbo type-check && turbo lint && turbo lint-root",
  "lint:prettier": "prettier --list-different .",
  "lint:css": "stylelint '**/*.css'",
  "preseed": "turbo setup",
  "playwright:install-build-tools": "npx playwright install --with-deps",
  "rename-challenges": "tsx tools/challenge-helper-scripts/rename-challenge-files.ts",
  "seed": "pnpm seed:surveys && pnpm seed:exams && DEBUG=fcc:* node ./tools/scripts/seed/seed-demo-user",
  "seed:certified-user": "pnpm seed:surveys && pnpm seed:exams && pnpm seed:ms-username && DEBUG=fcc:* node ./tools/scripts/seed/seed-demo-user --certified-user",
  "seed:donating-user": "pnpm seed:surveys && pnpm seed:exams && pnpm seed:ms-username && DEBUG=fcc:* node ./tools/scripts/seed/seed-demo-user --set-true isDonating",
  "seed:daily-challenges": "cd tools/daily-challenges && pnpm seed-daily-challenges",
  "seed:exams": "DEBUG=fcc:* node tools/scripts/seed-exams/create-exams",
  "seed:env-exam": "cd api && pnpm run seed:env-exam",
  "seed:surveys": "DEBUG=fcc:* node ./tools/scripts/seed/seed-surveys",
  "seed:ms-username": "DEBUG=fcc:* node ./tools/scripts/seed/seed-ms-username",
  "serve:client": "cd ./client && pnpm run serve",
  "serve:client-ci": "cd ./client && pnpm run serve-ci",
  "start": "turbo setup && npm-run-all -p develop:server serve:client",
  "test": "turbo test",
  "test-client": "turbo -F=@freecodecamp/client test",
  "test-api": "turbo -F=@freecodecamp/api test",
  "test-curriculum-content": "turbo -F=@freecodecamp/curriculum test-content",
  "prepare": "husky",
  "playwright:run": "pnpm -F e2e run playwright:run",
  "playwright:watch": "pnpm -F e2e run playwright:watch"
}
```

---

*Auto-generated by scripts/analyze-repo.mjs*