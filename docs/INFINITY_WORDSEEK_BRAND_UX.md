# Infinity WordSeek — Brand & Telegram UX Specification

## Brand voice

Infinity WordSeek should feel like a polished Telegram word game: concise, welcoming, competitive, and easy to understand. Avoid excessive emoji, noisy decoration, and long promotional paragraphs inside gameplay messages.

## Product naming

- Full name: Infinity WordSeek
- Short name in compact game messages: Infinity
- Game name in instructions: Infinity WordSeek
- Avoid: WordSeek, Word Guesser, or the previous developer/community identity in newly authored user-facing copy, except when referring to upstream attribution in repository documentation.

## Visual language

- Keep the existing letter-state colors and Telegram-native interaction model.
- Use consistent symbols and labels across game boards, help, daily mode, scores, and leaderboards.
- Keep game messages compact and readable in both light and dark Telegram themes.
- Do not hard-code decorative backgrounds or colors that reduce accessibility.
- Reuse existing card/banner generation only after inspecting its implementation and replacing the old artwork with an Infinity WordSeek asset.

## Start message content

The start screen should communicate, in this order:

1. Infinity WordSeek identity.
2. A one-line explanation: a multiplayer word guessing game on Telegram.
3. A clear first action: use /new to play.
4. A group invitation action.
5. Help and community/update links.

Do not replace the current updates, discussion, or donation destinations until the owner supplies the new official URLs.

## Help navigation

Keep the existing sectioned help menu and its working callback identifiers. Rebrand headings and descriptions without changing callback data. Keep documentation aligned with actual registered commands, including word-length modes, daily mode, group topic settings, score/leaderboard filters, and owner-only commands.

## Game message rules

- Preserve exact game mechanics and scoring behavior.
- Explain correct-position, wrong-position, and absent-letter feedback consistently.
- Keep winner, game-ended, daily streak, and leaderboard messages branded but not cluttered.
- Do not imply a feature exists unless its handler is registered and working.

## Telegram command menu

Retain existing command names and update descriptions only. Do not add BotFather commands for handlers that do not exist. Telegram bot username and token are external BotFather configuration and must be supplied by the owner.

## External links awaiting owner input

- Official updates channel
- Official discussion/support group
- Donation/support destination (optional)
- Final Telegram bot username

Until supplied, existing functional destinations should remain unchanged rather than being replaced with invented links.
