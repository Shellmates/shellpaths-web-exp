# Blog Lab

A minimal blog platform for enumeration training. The stack uses Next.js for the
frontend, Express for the API, and Nginx as a reverse proxy with virtual hosts.

## Local hosts

Add these to your `/etc/hosts` (or Windows hosts file) if you want to test
subdomains enumeration:

```
127.0.0.1 shellblog.com staff.shellblog.com admin.shellblog.com
```

## Run it (Docker)

```bash
docker compose up -d
```

Open `http://localhost` or `http://shellblog.com` in your browser.

if the port 80 is not free on your machine you can change it in the docker-compose.yml

