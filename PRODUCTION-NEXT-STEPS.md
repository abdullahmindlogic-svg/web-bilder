# Production platform: next phase

GitHub Actions is only a starter build runner. For a real Cloudflare-like platform:

1. User authentication and project ownership.
2. Authenticated upload API; store ZIPs in private object storage using short-lived signed URLs.
3. Backend validates file type, size, quota and ownership; queues build jobs.
4. Run untrusted builds in disposable, non-root containers or microVMs with CPU, memory, time, filesystem and network limits.
5. Static output goes to object storage/CDN.
6. PHP source stays outside public web root and runs in isolated PHP-FPM containers with per-site limits; add managed databases separately.
7. Return deployment URL; add custom domains and SSL.
8. Add rate limits, malware scanning, audit logs, backups and abuse controls.

Never expose GitHub tokens, storage credentials or API secrets in browser JavaScript. Never execute untrusted user code on the host. HTML/CSS/JS sent to a visitor's browser are inspectable; no platform can make those client-side files impossible to copy.
