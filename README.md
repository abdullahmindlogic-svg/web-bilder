# Cloud Website Build Server

Starter GitHub Actions build worker. Users supply their own project ZIP; this does not generate code with AI.

## Setup
1. Create a private GitHub repository.
2. Upload all files from this ZIP, preserving folders.
3. Put the user's project ZIP in the repository root named `project-upload.zip`.
4. Open Actions and enable workflows.
5. Run **Build User Website Project** and choose `static` or `php`.
6. Download `built-website-project` from the completed workflow's Artifacts.

Static ZIP must contain `index.html` at its root. PHP ZIP must contain `index.php` at its root. Never include `.env`, passwords, API keys, private keys, or other secrets.

## Important
GitHub Actions is a build runner, not an always-on hosting server or public API. This starter validates and packages user files; it does not publish a website or provide persistent PHP hosting/database/custom domains/SSL/CDN. PHP needs a separately managed PHP runtime. Production needs an authenticated upload API, private object storage, job queue, isolated build workers, deployment runtime, user accounts, quotas, and abuse controls.

HTML/CSS/JavaScript delivered to visitors' browsers can be inspected. PHP source can remain private only when executed server-side and not exposed from the public web root.
