# Step-by-Step Installation & Setup Guide

This guide details instructions for setting up, configuring, and building the Legese Tsegaye Enterprise Full-Stack Portfolio App on any local platform (OSX, Windows, Linux) in a self-hosting Node.js environment.

---

## Prerequisite Specifications
Before initiating installations, ensure your hosting device possesses:
1. **Node.js Engine:** Version `18.x` or `20.x` (LTS Recommended)
2. **Package Manager:** `npm` (v9+) or `Yarn` (v1.22+)
3. **Optional Database:** Local PostgreSQL (v14+) database instance (If using relational DB features instead of the flat-file database).

---

## 1. Extract and Verify Structure
Unpack the source files zip and navigate directly to your workspace root:
```bash
cd legese-tsegaye-portfolio
```

Verify that the following directories appear inside the workspace:
* `/src` (React, TypeScript codebase)
* `/server.ts` (Express server entry point)
* `/package.json` (Libraries metadata lists)
* `/vite.config.ts` (Vite deployment config)

---

## 2. Dependencies Provisioning
Run standard clean setups to fetch required packages from public repositories:
```bash
npm install
```
*Note: This command populates your `node_modules/` folder with Vite dependencies, React 18, Tailwind CSS compilation hooks, lucide-react icons, and Express routing packages.*

---

## 3. Configure Environmental Keys
Create a `.env` parameters file by duplicating our `.env.example` template:
```bash
cp .env.example .env
```

Open `.env` in any code editor (e.g., VS Code) and update variable placeholders:
```env
# System Variables
PORT=3000
NODE_ENV=development

# Session Encryption Secrets
JWT_SECRET=legesecryptokey2026_supersecret

# DB Parameters (Only if relational module is preferred)
DB_CONNECTION_STRING=postgresql://legese_admin:password@localhost:5432/legese_portfolio

# System Notifications
ADMIN_EMAIL=legesetsegaye41@gmail.com
```

---

## 4. Launching Local Development Hot-Reloader
Execute the workspace development script:
```bash
npm run dev
```

* **Outcome:** The local dev server binds on `http://localhost:3000`.
* **Behavior:** Modifications to backend files or frontend UI views triggers instant automated rebuild actions. You can browse page components dynamically or inspect network logs directly in your browser.

---

## 5. Compiling for Production Distributions
When compiling your build pipeline for production deployment (ready to upload to your staging environments):
```bash
npm run build
```

This compilation performs two major, fast actions:
1. **Frontend Compilation:** Optimizes, minifies, and bundles HTML/CSS/JS files cleanly into the static `/dist` directory.
2. **Backend Bundling:** Invokes `esbuild` to compile `server.ts` into a unified CommonJS single-package asset under `dist/server.cjs`. This addresses ESM resolution delays on standard Node networks.

---

## 6. Accessing Local Testing and Linter Registers
Ensure pristine code style standards are preserved before committing files:
```bash
# Run code checkups and audit unused imports
npm run lint
```
To launch a static environment previewing production bundles:
```bash
npm run start
```
*Browse to `http://localhost:3000` to preview the production build behavior.*
