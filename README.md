# AEGIX Worker Portal

A Next.js App Router site with the six original AEGIX Worker screens. The desktop sidebar and mobile navigation link to the same pages.

## Run on Windows

Use Node.js 20.9 or later. Extract the ZIP, open the folder that contains `package.json`, and run these commands in PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev -- --port 3100
```

Open [http://localhost:3100/worker](http://localhost:3100/worker). The default demo login is `worker@aegix.local` with password `Safety#2026`. The demo uses fictional records, and its sessions, acknowledged alerts, and password changes reset when the server process restarts. The Smart Safety ID test simulates a badge signal.

## Pages

| Page | Address |
| --- | --- |
| Worker dashboard | `/worker` |
| My alerts | `/worker/alerts` |
| Alert details | `/worker/alerts/[id]` |
| Smart Safety ID status | `/worker/id-status` |
| Safety guidelines | `/worker/safety-guidelines` |
| Worker profile | `/worker/profile` |

Workers sign in at `/login`. Protected pages and alert acknowledgment check the session on the server. Each approved worker can access only their own alerts.

## Connect the existing AEGIX API

Run the existing AEGIX server and copy `.env.example` to `.env.local`. Set `AEGIX_API_URL` to the server's base URL, such as `http://localhost:3000`, then restart Next.js. The portal uses the existing worker login, state, logout, and alert acknowledgment endpoints. Password changes for connected accounts are managed through the existing AEGIX administrator.

## Check and build

```powershell
npm.cmd run build
npm.cmd run typecheck
npm.cmd run start -- --port 3100
```

