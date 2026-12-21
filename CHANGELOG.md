# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]
### Changed
- A new task no longer overwrites an existing `TASK.md` from another task: the old file is renamed to `TASK-<slug>.md` first.
- Non-interactive runs (CI, scripts, headless mode) skip the name prefix instead of asking for a name.

## [1.2.0] - 2026-06-22
### Changed
- Log entries now require inline evidence (command + output + exit code); `Current State` may only claim something works if that proof is in the Log.

## [1.1.0] - 2026-06-21
### Added
- `SessionStart` hook and plugin marketplace listing for global, automatic activation.

### Removed
- Language-match rule, folded into the two-rule system (named response, living task document).

### Changed
- Rewrote READMEs (English and Portuguese) for clarity and added the hallucination-detector explanation for named responses.

## [1.0.0] - 2026-06-21
### Added
- Initial Zero Drift skill: named-response rule and `TASK.md` living task document.
- English and Portuguese READMEs.
