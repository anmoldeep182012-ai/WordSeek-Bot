# Infinity WordSeek

Infinity WordSeek is a Telegram word-guessing game for private chats and groups. Start a round, uncover the hidden word through letter feedback, compete with friends, and track your results on leaderboards.

## Features

- Private-chat and group gameplay
- Multiplayer group games
- Four-, five-, and six-letter game modes
- Daily word puzzle and streak tracking
- Letter feedback after every guess
- Group and global leaderboards
- Personal score history with time and word-length filters
- Group game controls and authorized game managers
- Forum-topic restrictions and topic recreation options
- Owner tools for moderation, broadcasts, and usage statistics

## Gameplay

1. Start a game with `/new` or choose a word length with `/new4`, `/new5`, or `/new6`.
2. Submit a valid word guess.
3. Read the letter feedback:
   - Green: correct letter in the correct position.
   - Neutral: correct letter in a different position.
   - Red: the letter is not in the target word.
4. The first player to guess correctly wins a group round. The game also ends when its configured attempt limit is reached.

## Main commands

| Command | Description |
| --- | --- |
| `/start` | Open Infinity WordSeek |
| `/help` | Open the rules and command guide |
| `/new` | Start the default word-length game |
| `/new4`, `/new5`, `/new6` | Start a game with a chosen word length |
| `/end` | End the active game when permitted |
| `/daily` | Play the daily puzzle in a private chat |
| `/pausedaily` | Leave daily mode and return to normal games |
| `/leaderboard` | View group or global rankings |
| `/score` | View personal or another player's scores |
| `/stats` | View bot statistics (authorized users) |

Additional group-management and owner commands are documented inside `/help`. Command availability may depend on chat type and permissions.

## Technology

- TypeScript
- Bun
- [grammY](https://grammy.dev/)
- PostgreSQL
- Kysely
- Redis and BullMQ
- Zod

## Requirements

- Bun runtime
- Telegram bot token from [BotFather](https://core.telegram.org/bots#botfather)
- PostgreSQL database
- Redis server

## Setup

1. Clone this repository:

   ```bash
   git clone https://github.com/anmoldeep182012-ai/WordSeek-Bot.git
   cd WordSeek-Bot
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Create a `.env` file using `.env.example` as the reference. At minimum, configure:

   ```env
   BOT_TOKEN=your-telegram-bot-token
   DATABASE_URL=your-postgresql-connection-string
   NODE_ENV=development
   REDIS_URI=redis://127.0.0.1:6379
   ```

4. Apply the database migrations using the repository's migration workflow:

   ```bash
   bun run db:migrate latest
   ```

5. Start the bot:

   ```bash
   bun run dev
   ```

   For production:

   ```bash
   bun run start
   ```

## Configuration

See `.env.example` for the full environment-variable schema. Keep real tokens, database credentials, and Redis credentials in your local environment. Never commit secrets.

## Development notes

- Keep game behavior and existing database compatibility intact when making branding changes.
- Do not rename migration files or database tables solely for cosmetic reasons.
- Test private chats, group games, daily mode, permissions, and leaderboard filters before deployment.
- Set the final Telegram bot username and profile artwork through BotFather.

## License

See [LICENSE](LICENSE).
