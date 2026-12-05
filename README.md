# git-commit-lint-lite

A lightweight, **zero-dependency** CLI tool to validate Git commit messages against the [Conventional Commits](https://www.conventionalcommits.org/) specification.

## Why git-commit-lint-lite?

Existing commit linting solutions often pull in dozens of heavy transitive dependencies, slowing down CI/CD pipelines and local Git hooks. `git-commit-lint-lite` uses only native Node.js modules, executing in under 15ms.

## Features

- **Zero Dependencies:** Uses pure Node.js standard libraries (`fs`, `path`).
- **Fast Execution:** Built for instant feedback inside `.git/hooks/commit-msg`.
- **Standard Compliant:** Enforces standard types (`feat`, `fix`, `docs`, `refactor`, etc.), optional scopes, and a 72-character header limit.

## Quick Start

Run directly via CLI:

```bash
node bin/cli.js "feat(api): add rate limiting middleware"

