# Deploy — GitHub-driven (push to main → auto rollout)

The Nuxt SSR **frontend** ships as a Docker container. Your **backend** runs on
the host at `localhost:6000` (loopback, private). A reverse proxy you manage
(**Nginx + Certbot**) is the only public entrypoint and terminates TLS.

On every push to `main`, CI (`.github/workflows/deploy.yml`) runs two jobs:

1. **build** — builds the Nuxt SSR image and pushes it to GHCR.
2. **deploy** — SSHes into the VPS, regenerates `.env` from GitHub
   Variables/Secrets, then `docker compose pull && up -d`.

No `.env` is stored on the server — it is rebuilt from GitHub every deploy.

## Architecture

```
Internet ──▶ Nginx (host, :80/:443, YOU manage, Certbot TLS)
               ├── /api/  ──▶  127.0.0.1:6000   backend (host, loopback, private)
               └── /      ──▶  127.0.0.1:3000   Nuxt SSR (Docker, host-net, loopback)
```

The frontend container runs with **host networking**, bound to `127.0.0.1:3000`:

- Its SSR server reaches the loopback-only backend directly at
  `${BACKEND_URL}` + `/api/v1` (i.e. `http://127.0.0.1:6000/api/v1`). Only the
  origin is configured (`NUXT_BACKEND_URL`); the `/api/v1` path lives in the app.
- Your Nginx reaches the frontend on `127.0.0.1:3000`.
- Nothing but Nginx listens publicly — frontend and backend are both loopback.

Browser API calls are same-origin (`/api/v1/...` → Nginx → backend), so **no
CORS** config is needed.

## 1. Configure GitHub

These live in a GitHub **Environment** named `tgFlow` (the `deploy` job declares
`environment: tgFlow`). Repo → **Settings → Environments → `tgFlow`** (create it
if missing), then add the environment's **Variables** and **Secrets** below.

### Variables (not secret)

| Name | Example | Meaning |
|------|---------|---------|
| `SSH_HOST` | `203.0.113.10` | VPS IP or hostname |
| `SSH_USER` | `deploy` | SSH login (e.g. `deploy` or `root`) |
| `SSH_PATH` | `gamestore` | Directory on the server for the deploy files (relative to `$HOME`, or absolute). CI `scp`s here and runs compose from it |
| `BACKEND_URL` | `http://127.0.0.1:6000` | Backend origin (whole URL) on the host loopback |
| `SSH_PORT` | `22` | Optional; defaults to 22 |

### Secrets

| Name | Meaning |
|------|---------|
| `SSH_KEY` | **Private** SSH key (PEM) whose public half is in the server's `~/.ssh/authorized_keys` |

`GITHUB_TOKEN` is provided automatically — it's used to log the server into GHCR
to pull the (private) image. No PAT needed.

## 2. One-time server setup

The server needs Docker, your SSH public key, and (managed by you) Nginx.

```bash
# On the VPS:
curl -fsSL https://get.docker.com | sh          # Docker + Compose plugin

# Add the deploy key's PUBLIC half:
echo "ssh-ed25519 AAAA... deploy" >> ~/.ssh/authorized_keys
```

Generate the key pair locally, put the **public** part on the server (above) and
the **private** part into the `SSH_KEY` secret:

```bash
ssh-keygen -t ed25519 -f gamestore_deploy -N ""
# gamestore_deploy      -> paste into SSH_KEY secret
# gamestore_deploy.pub  -> append to server authorized_keys
```

## 3. Nginx + TLS (you manage this)

The frontend deploy does **not** touch Nginx. Copy/adapt
[`nginx.example.conf`](./nginx.example.conf) into your Nginx — it proxies `/api/`
to `127.0.0.1:6000` and everything else to `127.0.0.1:3000`.

```bash
# On the VPS, roughly:
sudo cp ~/gamestore/nginx.example.conf /etc/nginx/sites-available/gamestore
sudo ln -s /etc/nginx/sites-available/gamestore /etc/nginx/sites-enabled/
# edit server_name to your domain, then:
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d your-domain.example.com   # issues + wires up TLS
```

## 4. DNS

Point the domain's **A-record at the VPS IP** and open ports **80/443**. Certbot
can't issue the TLS cert until DNS resolves to the server. (DNS is a prerequisite
for step 3's `certbot` command.)

## 5. Deploy

Just push:

```bash
git push origin main
```

Watch it in the repo's **Actions** tab. You can also trigger manually:
**Actions → Build and deploy → Run workflow**. Then open `https://<domain>`.

## Rollback

Images are also tagged by git SHA. To pin an older build, SSH in and:

```bash
cd ~/gamestore
sed -i 's/^IMAGE_TAG=.*/IMAGE_TAG=sha-1a2b3c4/' .env
docker compose pull && docker compose up -d
```

(Note: the next push to `main` regenerates `.env` with `IMAGE_TAG=latest` and
rolls forward again.)

## How the API wiring works

| Caller | Env var | Resolves to | Path |
|--------|---------|-------------|------|
| SSR (Nitro) | `NUXT_BACKEND_URL` (+ app's `apiBase`) | `http://127.0.0.1:6000/api/v1` | container (host-net) → host loopback → backend |
| Browser | app's `apiBase` = `/api/v1` | same-origin `/api/v1/...` | browser → Nginx → backend |

`NUXT_BACKEND_URL` is set in `deploy/docker-compose.yml` (from `.env`'s
`BACKEND_URL`); the `/api/v1` path is a code constant (`runtimeConfig.public.apiBase`
in `nuxt.config.ts`), reused by both sides. Browser calls are same-origin (one
domain), so **no CORS** config is needed.

## Backend requirements

The backend runs on the host at `localhost:6000` (loopback). Two things must hold:

1. **Loopback binding is fine.** The frontend uses host networking, so it reaches
   `127.0.0.1:6000` natively — no need to bind the backend to `0.0.0.0`. Keep the
   port closed to the public; only Nginx (`/api/*`) fronts it.
2. **Allow the domain.** Nginx forwards the original `Host` (`your-domain`) for
   browser `/api/*` traffic, so add your domain to Rails `config.hosts` (or clear
   it) or those requests get blocked.

## Manual deploy (fallback, no GitHub)

If you ever need to deploy by hand, `.env.example` documents every value — copy it
to `.env` on the server and run `docker compose pull && up -d`.
