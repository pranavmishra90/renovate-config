# Instructions for agents

## Purpose

This repository provides shared Renovate configuration and CI automation for organization and namespace repositories. Renovate targets the self-hosted Forgejo instance at `git.mishracloud.com`; the repository is hosted on Forgejo and also used on GitHub.

## Configuration and Execution

- `config.js` is the central configuration for onboarding, dependency updates, grouping, and automerge. Read it before changing Renovate behavior, and preserve the distinction between shared defaults, package rules, and presets where practical.
- `default.json` declares the Renovate configuration schema.
- `run.sh` is the local entry point; it accepts optional environment values from stdin.
- `.forgejo/workflows/renovate.yml` runs the pinned Renovate container on a daily schedule, pushes to `main`, and manual dispatch.

## CI and Secrets

- Treat Forgejo Actions and GitHub Actions as supported. Keep workflow changes compatible across both platforms and align equivalent workflows where they exist; document intentional platform-specific differences. Consider triggers, runners/containers, checkout actions, environment variables, and secret availability.
- Store credentials in CI secrets or the local `.env` file. Never commit tokens or other secrets.