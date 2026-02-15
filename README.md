# Call — Video Calling App

## Prerequisites

- **Node.js** 20+
- **Rust** (install via [rustup.rs](https://rustup.rs))
- **Tauri CLI**: `cargo install tauri-cli --version "^2.0.0"`
- **PostgreSQL** 15+
- **Redis** 7+

## Setup

```bash
# Install dependencies
npm install

# Setup database
cp .env.example .env   # edit DATABASE_URL
cd libs/db && npx prisma migrate dev && cd ../..
```

## Development

```bash
# Run desktop app (Tauri + Svelte)
npm run dev:desktop

# Run API server
npm run dev:api

# Run signaling server
npm run dev:signaling
```

## Project Structure (FSD + Nx)

```
call/
├── apps/
│   ├── desktop/          # Tauri + Svelte (FSD architecture)
│   │   ├── src/
│   │   │   ├── app/      # App initialization, providers
│   │   │   ├── pages/    # Page components
│   │   │   ├── widgets/  # Composed UI blocks
│   │   │   ├── features/ # User actions (start-call, toggle-mic)
│   │   │   ├── entities/ # Domain models (user, call, contact)
│   │   │   └── shared/   # UI kit, utils, API client
│   │   └── src-tauri/    # Rust backend
│   ├── api/              # REST API (Fastify)
│   └── signaling/        # WebSocket signaling server
├── packages/
│   └── shared-types/     # Shared TypeScript types
└── libs/
    └── db/               # Prisma schema & migrations
```
