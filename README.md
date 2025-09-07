[![Build status](https://github.com/Telefonica/confluence-tools/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/Telefonica/confluence-tools/actions?query=workflow%3Abuild+branch%3Amain)
[![Last commit](https://img.shields.io/github/last-commit/Telefonica/confluence-tools.svg)](https://github.com/Telefonica/confluence-tools/commits)
[![Last release](https://img.shields.io/github/release-date/Telefonica/confluence-tools.svg)](https://github.com/Telefonica/confluence-tools/releases)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![npm version](https://img.shields.io/npm/v/@telefonica/confluence-sync.svg)](https://www.npmjs.com/package/@telefonica/confluence-sync)

# Confluence tools

This repository contains a set of tools that can be used to interact with Confluence.

They are distributed as NPM packages. Please refer to the documentation of each package for more information.

## Main packages

- [Markdown Confluence Sync](components/markdown-confluence-sync/README.md): A tool to **synchronize a folder containing Markdown files with Confluence pages**. Supports Mermaid diagrams and per-page configuration using [frontmatter metadata](https://jekyllrb.com/docs/front-matter/). Works great with [Docusaurus](https://docusaurus.io/).
- [Confluence Sync](components/confluence-sync/README.md): A tool that **creates/updates/deletes Confluence pages based on a list of objects containing the page contents**. Supports nested pages and attachments upload.

## Other tools

These tools are used by the main packages, but are also published as separate packages:

- [child-process-manager](components/child-process-manager/README.md): A tool to manage child processes. Useful to execute shell commands from tests and check their output, for example.

## Internal tools

Some other components in the repository are not published, because they are used only in the development of the main packages:

- [eslint-config](components/eslint-config/README.md): Base configuration for ESLint, enabling to extend it on each different component.
- [cspell-config](components/cspell-config/README.md): Base configuration for cspell, enabling to extend it on each different component.

# Getting started (monorepo)

## Prerequisites

- **Node.js ≥ 18**
- **pnpm ≥ 8** (install with `npm i -g pnpm`)

## Install dependencies

```bash
# Clone the repository
git clone git@github.com:escenit/confluence-tools.git
cd confluence-tools

# Install dependencies
pnpm install
```

## Build Commands

```bash
# Build specific package
npx nx build markdown-confluence-sync

# Build all packages
npx nx run-many --target=build --all
```

## Testing

```bash
# Run unit tests
npx nx run-many --target=test:unit --all

# Run integration tests
npx nx run-many --target=test:component --all

# Run complete test suite
npx nx run-many --target=check:all --all

# Generate coverage report
npx nx run confluence-sync:test:unit -- --coverage
open components/confluence-sync/coverage/lcov-report/index.html
```

# Authentication

`confluence-tools` supports multiple auth modes for Confluence Cloud REST APIs:

| Mode     | When to use                                 | Required env vars                                                                                                     |
| -------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `basic`  | Scripts/CI using an Atlassian **API token** | `CONFLUENCE_AUTH_MODE=basic`, `CONFLUENCE_EMAIL`, `CONFLUENCE_API_TOKEN`                                              |
| `oauth2` | 3-LO OAuth apps (user-consent flow)         | `CONFLUENCE_AUTH_MODE=oauth2`, `CONFLUENCE_ACCESS_TOKEN`                                                              |
| `jwt`    | Atlassian Connect server-to-server apps     | `CONFLUENCE_AUTH_MODE=jwt`, `CONFLUENCE_JWT_ISSUER`, `CONFLUENCE_JWT_SECRET`, optional `CONFLUENCE_JWT_EXP` (seconds) |

### Notes

- For **Confluence Cloud**, Atlassian recommends **Basic auth with API tokens** for scripts and other REST clients (email + API token). ([developer.atlassian.com][1])
- API tokens are created in your Atlassian account and used in Basic auth. ([developer.atlassian.com][2])
- OAuth 2.0 (3-LO) is supported for user-installed apps; ensure proper scopes. ([developer.atlassian.com][3])
- Connect apps authenticate with **JWT**. ([developer.atlassian.com][4])

### Migration from legacy `CONFLUENCE_PAT`

If you previously used `CONFLUENCE_PAT`, migrate to **Basic**:

```bash
# before (legacy)
# CONFLUENCE_PAT=...

# now
CONFLUENCE_AUTH_MODE=basic
CONFLUENCE_EMAIL=you@example.com
CONFLUENCE_API_TOKEN=your_api_token
```

> Tracking: [Issue #56](https://github.com/Telefonica/confluence-tools/issues/56)

### Common environment variables

| Variable                  | Example                           | Description                                 |
| ------------------------- | --------------------------------- | ------------------------------------------- |
| `CONFLUENCE_URL`          | `https://your-site.atlassian.net` | Confluence Cloud base URL                   |
| `CONFLUENCE_SPACE_KEY`    | `SPACE`                           | Target space key                            |
| `CONFLUENCE_ROOT_PAGE_ID` | `123456`                          | Root page id for tree modes                 |
| `CONFLUENCE_README_ID`    | `7890`                            | (Optional) Page id to render README content |
| `CONFLUENCE_AUTH_MODE`    | `basic \| oauth2 \| jwt`          | Authentication mode                         |
| `CONFLUENCE_EMAIL`        | `you@example.com`                 | For Basic mode                              |
| `CONFLUENCE_API_TOKEN`    | `atlassian_api_token`             | For Basic mode                              |
| `CONFLUENCE_ACCESS_TOKEN` | `eyJ...`                          | For OAuth 2.0 (3-LO)                        |
| `CONFLUENCE_JWT_ISSUER`   | `your-app-key`                    | For Connect JWT                             |
| `CONFLUENCE_JWT_SECRET`   | `shared-secret`                   | For Connect JWT                             |
| `CONFLUENCE_JWT_EXP`      | `300`                             | (Optional) JWT expiry in seconds            |

### Example: GitHub Actions

```yaml
env:
  CONFLUENCE_URL: ${{ secrets.CONFLUENCE_URL }}
  CONFLUENCE_SPACE_KEY: ${{ secrets.CONFLUENCE_SPACE_KEY }}
  CONFLUENCE_ROOT_PAGE_ID: ${{ secrets.CONFLUENCE_ROOT_PAGE_ID }}
  CONFLUENCE_README_ID: ${{ secrets.CONFLUENCE_README_ID }}

  # choose the auth mode + vars you actually use:
  CONFLUENCE_AUTH_MODE: ${{ secrets.CONFLUENCE_AUTH_MODE }}
  CONFLUENCE_EMAIL: ${{ secrets.CONFLUENCE_EMAIL }}
  CONFLUENCE_API_TOKEN: ${{ secrets.CONFLUENCE_API_TOKEN }}
  CONFLUENCE_ACCESS_TOKEN: ${{ secrets.CONFLUENCE_ACCESS_TOKEN }}
  CONFLUENCE_JWT_ISSUER: ${{ secrets.CONFLUENCE_JWT_ISSUER }}
  CONFLUENCE_JWT_SECRET: ${{ secrets.CONFLUENCE_JWT_SECRET }}
  CONFLUENCE_JWT_EXP: ${{ secrets.CONFLUENCE_JWT_EXP }}
```

> **Migration Note**: Replace legacy `CONFLUENCE_PAT` with the new basic auth format. See [Issue #56](https://github.com/Telefonica/confluence-tools/issues/56) for details.

# Contributing

We welcome contributions! Please read our [Contributing Guidelines](.github/CONTRIBUTING.md) before submitting pull requests.

# Resources

- [Atlassian API Token Guide](https://developer.atlassian.com/cloud/confluence/basic-auth-for-rest-apis/)
- [OAuth 2.0 Documentation](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/)
- [JWT Authentication](https://developer.atlassian.com/cloud/jira/software/security-for-connect-apps/)

# License

This project is licensed under the Apache-2.0 License - see the [LICENSE](./LICENSE) file for details.
