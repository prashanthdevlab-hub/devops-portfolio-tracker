# DevOps Portfolio & Learning Tracker (Private)

A zero-dependency, offline-friendly static website combining **Nandyala Prashanth's** DevOps/Platform resume preview with an interactive **7-stage Cloud / Platform / DevOps learning tracker**, **Linux command lab**, and **re-quiz**.

> **Privacy note:** This repository is **private** (no public GitHub Pages site). Default profile data also omits your phone number and anonymizes client naming.

## Run Locally (100% Private)

No Node.js, build step, or server required:

1. Clone this repository to your personal PC.
2. Double-click **`index.html`** to open it in any browser.

Optional local server (e.g., inside WSL Ubuntu):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Features

- **Overview:** Career transition summary, live terminal snapshot of your latest session, progress KPIs, hands-on practice highlights, and recent check-ins.
- **7-Stage Roadmap:** Interactive checklist (`Linux` → `Bash/Python` → `Docker` → `GitHub Actions` → `AWS` → `Terraform` → `Kubernetes/Helm/Observability`) + form to log new study sessions.
- **Command Lab & Quick Re-Quiz:** Search/filter Linux commands (`Learned`, `Needs Review`, `Up Next`), click status pills to cycle mastery, copy commands in one click, and retake the Session 1 re-quiz (answering correctly marks review items as `Completed`).
- **Portfolio / Resume:** Privacy-safe layout with **Print / Save PDF** support.
- **Export MD:** Copies a Markdown progress snapshot to your clipboard (or downloads it) so you can paste updates back into your notes or tracker.
- **Dark / Light Mode:** Persisted automatically in browser `localStorage`.

## Updating Content

Edit **`data.js`** to update permanent resume entries, quiz scores, commands, or completed roadmap milestones, then commit and push to this private repository.
