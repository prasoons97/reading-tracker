# Reading Tracker

A reading tracker web app for students and everyday readers who want an organized place to log and follow their reading.

> **Status:** Early development. The project setup is in place, and the features below are planned but not built yet.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [What's Next](#whats-next)
- [Help and Contributing](#help-and-contributing)
- [License](#license)
- [Author](#author)

## About

Reading Tracker gives readers one place to keep their books and see what they are reading. The first version (MVP) focuses on managing a personal book collection.

## Features

Planned for the MVP:

- Add, edit, and delete books
- Manage the reading status of each book
- Browse the book collection
- Search and filter books
- View the details of a single book

## Tech Stack

| Part | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| Validation | Zod |
| Tooling | npm workspaces, ESLint (frontend), tsx |

## Architecture

The project is a monorepo with three npm workspaces: `frontend`, `backend`, and `packages`.

- The **frontend** is a React app served by Vite during development.
- The **backend** is an Express server.
- **Shared code**, such as Zod schemas, belongs in `packages/shared` so both sides can use it.

During development, Vite forwards requests that start with `/api` to the backend on port 3001. Frontend code should therefore call `/api/...` without a host name.

## Project Structure

```text
reading-tracker/
├─ backend/
│  ├─ src/
│  │  └─ server.ts        # Express server
│  ├─ package.json
│  └─ tsconfig.json
├─ frontend/
│  ├─ public/             # Static files
│  ├─ src/                # React code
│  ├─ package.json
│  └─ vite.config.ts      # Vite settings and API proxy
├─ packages/
│  ├─ shared/
│  │  └─ src/
│  │     └─ schema.ts     # Shared schemas
│  └─ package.json
├─ .env.example           # Template for environment variables
├─ package.json           # Workspaces and shared scripts
└─ README.md
```

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) 22.13 or newer in the 22.x series, or 24 or newer
- npm (included with Node.js)

### Installation

```sh
git clone https://github.com/prasoons97/reading-tracker.git
cd reading-tracker
npm install
```

This installs the packages for all workspaces.

Then create your local environment file:

```sh
cp .env.example .env
```

See [Configuration](#configuration) for what it contains.

### Run the app

Start the frontend and the backend in two separate terminals, both from the root folder:

```sh
npm run dev
```

```sh
npm run dev:backend
```

- Frontend: <http://localhost:5173>
- Backend: <http://localhost:3001>

## Configuration

The backend reads its settings from a `.env` file in the root folder.

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port for the backend server | `3001` |

If you change `PORT`, also update the proxy address in [frontend/vite.config.ts](frontend/vite.config.ts), then restart both apps.

`.env` is ignored by Git, so secrets such as API keys belong there and must never be committed. When you add a new variable, add its name to [.env.example](.env.example) without the real value.

## Available Scripts

Run these from the root folder:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the frontend in development mode |
| `npm run dev:backend` | Start the backend and restart it when files change |
| `npm run build` | Build the frontend and the backend |
| `npm run lint --workspace=frontend` | Check the frontend code with ESLint |
| `npm run start --workspace=backend` | Run the built backend |

## What's Next

These are outside the MVP and may be added if time permits:

- External book APIs
- Reading goals
- Statistics
- Reading history
- Ratings and reviews

## Help and Contributing

Found a bug or have a question? Open an [issue](https://github.com/prasoons97/reading-tracker/issues).

To suggest a change, create a branch, commit your work, and open a pull request against `main`.

## License

ISC, as stated in [package.json](package.json).

## Author

Created by:
[Prasoon](https://github.com/prasoons97).
[Kim](https://github.com/kimelliotkarlsson).
