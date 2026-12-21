# Changelog

**GitHub Releases are the single source of truth** for all versioned release notes in **Home Fitness Studio**:

👉 **https://github.com/RonaldvdH/home-fitness/releases**

Every merged `feat`, `fix`, `refactor`, or `perf` PR automatically creates an annotated SemVer git tag (`vX.Y.Z`) and publishes generated release notes via [`.github/workflows/release.yml`](.github/workflows/release.yml), avoiding bot commits and double CI builds on `main` (see [`ADR-0006`](docs/ADR/0006-conventional-commits-semver-releases.md)).

To avoid duplicate manual maintenance, this file no longer mirrors individual releases (historical entries up to `v0.6.1` remain in git history and on the GitHub Releases page).
