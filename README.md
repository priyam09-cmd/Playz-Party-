# 🎧 PLAYZ PARTY

A Discord-only music bot with slash commands, voice playback, per-server queues, loop modes, volume control, and interactive player buttons.

## Features
- `/play` — play an authorized direct audio-file URL
- `/join`, `/leave`, `/pause`, `/resume`, `/skip`, `/stop`
- `/queue`, `/nowplaying`, `/volume`, `/shuffle`, `/loop`, `/remove`
- Interactive Pause / Resume / Skip / Stop buttons
- Separate queue and player for each Discord server
- TypeScript, FFmpeg, Dockerfile, GitHub Actions CI

## Audio-source limitation
This starter accepts direct HTTP(S) audio-file URLs (MP3, M4A, AAC, OGG, OPUS, WAV, FLAC, WEBM). It does not search YouTube/Spotify or extract protected streams. Use only audio you own, are authorized to stream, or that is licensed for this use. A webpage URL is not a direct audio stream.

## Setup
1. Create a Discord application at https://discord.com/developers/applications and add a bot.
2. Enable the `bot` and `applications.commands` scopes and grant View Channels, Send Messages, Embed Links, Connect, Speak, and Read Message History.
3. Install Node.js 22.12+ and FFmpeg.
4. Copy `.env.example` to `.env` and set `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`; optionally set `DISCORD_GUILD_ID` for fast test-server command registration.
5. Run:

```bash
npm install
npm run deploy:commands
npm run dev
```

Production: `npm run build && npm start`.

## Hosting
GitHub Actions is CI, not an always-on runtime host. Deploy this repository to a VPS or a suitable Node/Docker host that supports long-running processes and outbound network access. Configure the environment variables in the host dashboard. Never commit `.env` or expose your bot token; reset it immediately if leaked.

## Commands
| Command | Purpose |
|---|---|
| `/play url:` | Play a direct audio URL |
| `/join`, `/leave` | Join or leave voice |
| `/pause`, `/resume` | Playback control |
| `/skip`, `/stop` | Skip or stop |
| `/queue`, `/nowplaying` | Track information |
| `/volume percent:` | Set volume from 0–100 |
| `/shuffle` | Shuffle upcoming tracks |
| `/loop mode:` | Off, track, or queue |
| `/remove position:` | Remove an upcoming track |

This is a starter release; compatibility depends on the direct media host and its streaming behavior.
