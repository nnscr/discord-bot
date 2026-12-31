You don't want to use this.

Add .env file with DISCORD_TOKEN and run with bun run start

Good look

## Railway deployment

[Railway project (EU West, Amsterdam)](https://railway.com/project/23e9c677-f116-4101-810b-dada23cecc3e)

The local repository is linked to the Railway project. To deploy code changes from the project directory:

```sh
railway up --service discord-bot
```

If working from a new checkout, link it to the existing `discord-bot` project first using `railway link`.

Build with the Dockerfile and deploy a single replica (always on; no public HTTP domain is needed). Attach a persistent volume at `/app/var` before starting the bot. The SQLite database is `/app/var/memory.db`. Configure `DISCORD_TOKEN`, `OPENAI_API_KEY`, `OPENAI_MODEL` and, if used, `TEST_MODE` in the service variables, not in the image or repository.

When migrating an existing bot, take a consistent SQLite backup from the old host and import it into the mounted volume. Stop the old bot before activating the same Discord token on the new host; never run two copies with the same token. Keep the old host available for rollback and verify the bot and memory before decommissioning it.

The active code is in `src/`; the unfinished `bot-neu/` directory is not deployed. The default AI prompt in `ai/system-prompt.md` is packaged in the image. An optional `var/system-prompt.md` on the persistent volume takes precedence and is re-read for each new message. For Railway, upload the updated prompt to `/system-prompt.md` on the selected volume (`railway volume files upload ./ai/system-prompt.md /system-prompt.md --overwrite`), or edit it through the service volume tools; no redeployment is necessary. Delete the override to fall back to the packaged prompt. Docker Compose still bind-mounts the default prompt locally.
