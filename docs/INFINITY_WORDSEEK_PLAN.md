# Infinity WordSeek — Rebrand & Implementation Plan

## 1. Project identity

- Product name: Infinity WordSeek
- Telegram display name: Infinity WordSeek
- Repository/package identity: infinity-wordseek
- Product category: Telegram word-guessing game
- Brand direction: clean, premium, minimal, game-focused
- Existing implementation language/runtime: TypeScript + Bun
- Existing Telegram framework: grammY

## 2. Repository strategy

This repository remains the main codebase. The existing game engine and working behavior are the foundation; this is a rebrand and controlled improvement, not a rewrite.

All implementation work should be made on the `branding/infinity-wordseek` branch first. Keep the original `master` branch unchanged until the rebrand is reviewed and tested.

## 3. Existing gameplay to preserve

Based on the current project documentation, retain:

- Word guessing in private chats and group chats
- Multiplayer group games
- Random five-letter target words
- Letter-position feedback after each guess
- Configurable attempt limits
- Group game administration and ending games
- Group and global leaderboards
- Personal scores and time-filtered rankings
- Usage statistics for authorized administrators

## 4. Existing command surface

Preserve the current command behavior unless implementation review finds a conflict:

- `/new` — start a game
- `/end` — end the active game, with group admin restrictions
- `/help` — show rules and command guide
- `/leaderboard` — show group/global rankings and supported time filters
- `/score` — show personal or requested player scores
- `/stats` — show usage statistics to authorized users

Do not advertise commands that are not implemented.

## 5. Rebranding scope

Replace user-facing references to the old WordSeek / Word Guesser identity with Infinity WordSeek where appropriate:

- README and project documentation
- Package name and metadata
- Bot start/help messages
- Command descriptions and menu metadata
- Game result, leaderboard, score and error messages
- Generated game cards or images, if present
- Logs and diagnostics that are intended for users

Do not rename internal database tables or migration identifiers blindly. Preserve compatibility with existing stored data.

## 6. Technical constraints

The repository currently documents these dependencies and services:

- Bun runtime
- TypeScript
- grammY
- PostgreSQL
- Kysely migrations
- Redis and BullMQ

Keep the current architecture unless code inspection and tests show a concrete reason to change it. Do not introduce Docker, a new database, or a second bot framework as part of a branding-only change.

## 7. Configuration and secrets

- Keep bot tokens and service credentials in environment variables.
- Never commit real tokens, database URLs, Redis credentials, or exported session data.
- Update example configuration and deployment documentation only after verifying the actual configuration loader.
- Do not invent a Telegram username or token; set the final username through BotFather.

## 8. Validation checklist

Before considering the rebrand complete:

- Install dependencies using the repository's documented Bun workflow.
- Run type checking and available tests.
- Run database migrations against a test database.
- Verify private-chat game creation and guessing.
- Verify group multiplayer behavior and admin-only ending.
- Verify leaderboard and score filters.
- Verify help text and Telegram command descriptions.
- Search for stale user-facing WordSeek / Word Guesser branding.
- Confirm no secrets were added to Git.

## 9. Current limitations / items to inspect

The repository README and package manifest have been reviewed. The source tree and runtime handlers still need a complete inspection before changing implementation files. In particular, identify the real entry point, command registration, text templates, image/card generation, configuration schema, and test scripts before editing those areas.

## 10. Delivery sequence

1. This plan and repository audit.
2. Brand copy, command descriptions, and user-facing UX specification.
3. Source-level rebrand of handlers, templates, and generated assets.
4. README, package metadata, and deployment/configuration documentation.
5. Automated checks and manual Telegram test plan.
6. Review the branch and merge only after validation.
