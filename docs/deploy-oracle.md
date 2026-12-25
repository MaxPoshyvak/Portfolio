# Deploy: backend on Oracle Cloud

The backend runs with Docker Compose on the same VM as Project Hub, behind the shared Caddy proxy. Postgres stays on Supabase, the frontend stays where it is.

Host: `https://portfolio.88-96-34-23.sslip.io` (API under `/api`, Swagger at `/api-docs`).

## One-time VM setup

Docker, the `proxy` network and the Caddy proxy are already installed (see Project Hub's `docs/deploy-oracle.md`).

1. Create the folders, owned by the `deploy` user: `/opt/portfolio`, `/opt/portfolio/env`, `/opt/portfolio/releases`.
2. Copy `deploy/deploy.sh` to `/opt/portfolio/deploy.sh` and make it executable.
3. Create `/opt/portfolio/env/api.env`, readable only by `deploy`. One `KEY=value` per line, **without quotes** (the file is read raw):

    | Key                  | Note                                                        |
    | -------------------- | ----------------------------------------------------------- |
    | `DATABASE_URL`       | Supabase, see below                                         |
    | `JWT_SECRET`         | the same as on the old host, or users are signed out        |
    | `GITHUB_TOKEN`       |                                                             |
    | `OPENROUTER_API_KEY` |                                                             |
    | `CLIENT_URL`         | frontend origin for CORS, no trailing slash                 |
    | `PREVIEW_ORIGINS`    | optional, extra exact origins for CORS, comma separated     |
    | `PROJECT_HUB_KEY`    | error tracking                                              |
    | `GIT_SHA`            | optional, release name in error reports                     |
    | `SMTP_USER`          | Gmail address that sends contact form messages              |
    | `SMTP_PASS`          | Gmail app password (not the account password)               |
    | `CONTACT_EMAIL_TO`   | optional, where to send them; `SMTP_USER` by default        |

    Without `SMTP_USER` and `SMTP_PASS` messages are only saved and shown in the admin panel. Another provider works too: set `SMTP_HOST` and `SMTP_PORT`.

4. Copy `deploy/portfolio.caddy` to `/opt/proxy/caddy/sites/portfolio.caddy` and reload Caddy:
   `docker exec proxy-caddy-1 caddy reload --config /etc/caddy/Caddyfile`

## Database URL

The local `.env` uses the direct host `db.<ref>.supabase.co`, which resolves to IPv6 only. If the VM has no IPv6, use the **Session pooler** string from the Supabase dashboard (Connect): host `aws-*.pooler.supabase.com`, port 5432, user `postgres.<ref>`.

The deploy runs no migrations: the Supabase database is already migrated. Apply new migrations by hand before deploying code that needs them.

```bash
cd packages/database
bunx prisma migrate deploy
node --env-file=.env prisma/seed-translations.mjs # once: Ukrainian texts, skips fields that are already filled in
```

## Deploy

From the repo, with a committed tree (`git archive` leaves out uncommitted changes):

```bash
git archive --format=tar.gz HEAD | ssh deploy@<vm> /opt/portfolio/deploy.sh
```

Use an SSH key without a forced command. Project Hub's CI key only ever runs Project Hub's deploy script.

The script builds the image on the VM, starts it, waits until it is healthy and rolls back to the previous version if it is not. `deploy.sh` itself is not updated by a deploy: copy it by hand after changing it.

## After the first deploy

Point the frontend's `NEXT_PUBLIC_API_URL` at the new host (the same path suffix as before) and rebuild the frontend.

## Operations

```bash
docker logs --tail 100 portfolio-api-1
```

After editing `env/api.env`, recreate the container:

```bash
export IMAGE_TAG=$(cat /opt/portfolio/current)
docker compose -f /opt/portfolio/releases/$IMAGE_TAG/deploy/docker-compose.yml up -d --force-recreate api
```
