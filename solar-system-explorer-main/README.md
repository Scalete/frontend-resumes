# Solar System Explorer

[![CI](https://github.com/Dm1trik/solar-system-explorer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Dm1trik/solar-system-explorer/actions/workflows/ci.yml)

An interactive cross-platform solar system visualization built with
Next.js and React Native, powered by real planetary position data
and shared business logic.

The project is organized as an npm workspaces monorepo, allowing
both applications to reuse the same API client, state management,
TypeScript types, and orbital calculations.

## Features

- Interactive visualization of the Sun and eight planets.
- Planetary positions fetched from an external REST API.
- Drag and drop planets along their respective orbits.
- Refresh planetary positions from the API.
- Responsive layouts for desktop, tablet, and mobile devices.
- Orbit and active planet highlighting during dragging.
- Loading states and error handling.
- API request timeout and protection against duplicate requests.
- Preservation of existing planetary positions when requests fail.
- Multi-touch handling in the mobile application.
- Shared business logic across web and mobile platforms.

## Tech Stack

### Web

- Next.js
- React
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Lucide React

### Mobile

- React Native
- Expo
- TypeScript
- NativeWind
- Redux Toolkit
- React Native SVG
- Lucide React Native

### Shared Infrastructure

- npm Workspaces
- ESLint
- GitHub Actions

## Project Structure

```text
solar-system-explorer/
├── apps/
│   ├── web/               # Next.js web application
│   └── mobile/            # React Native mobile application
├── packages/
│   └── core/
│       └── src/
│           ├── api/       # Shared API client
│           ├── constants/ # Celestial bodies and configuration
│           ├── store/     # Redux store and slices
│           ├── types/     # Shared TypeScript types
│           ├── utils/     # Orbital calculations
│           └── index.ts   # Public package API
├── .github/
│   └── workflows/         # CI configuration
├── package.json
├── package-lock.json
└── README.md
```

## Architecture

Both applications consume the internal `@solar-system/core` package.

The shared package contains:

- API requests and response validation.
- Redux Toolkit store and state management.
- Celestial body definitions.
- Orbital position and angle calculations.
- Shared TypeScript types and constants.

Each application maintains its own UI components, gesture handling,
layout logic, and Redux store instance.

This separation keeps the business logic platform-independent
while allowing each application to use platform-specific
rendering and interaction mechanisms.

## Getting Started

### Prerequisites

- Node.js 24 (recommended)
- npm
- Git
- Expo Go for testing the mobile application on a physical device

### Installation

Clone the repository:

```bash
git clone https://github.com/Dm1trik/solar-system-explorer.git
cd solar-system-explorer
```

Install dependencies for all workspaces:

```bash
npm ci
```

### Running the Web Application

From the repository root:

```bash
npm run dev:web
```

Open [http://localhost:3000](http://localhost:3000)
in your browser.

### Running the Mobile Application

From the repository root:

```bash
npm run dev:mobile
```

Scan the QR code using a compatible version of Expo Go.

Make sure your computer and mobile device are connected
to the same network when using the default LAN connection.

If you encounter Metro cache-related issues, run:

```bash
npm run dev:mobile:clear
```

### Production Web Build

```bash
npm run build:web
npm run start:web
```

## Available Scripts

Run all commands from the repository root.

| Command                    | Description                                 |
| -------------------------- | ------------------------------------------- |
| `npm run dev:web`          | Start the Next.js development server        |
| `npm run dev:mobile`       | Start the Expo development server           |
| `npm run dev:mobile:clear` | Start Expo and clear the Metro cache        |
| `npm run build:web`        | Create a production web build               |
| `npm run start:web`        | Start the production web application        |
| `npm run lint:web`         | Run ESLint for the web application          |
| `npm run typecheck`        | Run TypeScript checks for both applications |

## Continuous Integration

GitHub Actions automatically validates the project on pushes
and pull requests targeting the `main` branch.

The CI workflow performs:

1. Dependency installation using `npm ci`.
2. ESLint validation for the web application.
3. TypeScript validation for both applications.
4. Next.js production build.

The workflow runs on Ubuntu with Node.js 24 and uses npm
dependency caching to improve execution time.

## API & Limitations

Planetary position data is provided by
[Free Horoscope API](https://freehoroscopeapi.com/explorer?endpoint=planetary-positions).

The application uses planetary longitude values to determine
angular positions along the displayed orbits.

Since the API provides geocentric data, the resulting visualization
is illustrative rather than a scientifically accurate heliocentric
model.

Earth is not included in the API response, so its angular position
is approximated using the opposite longitude of the Sun.

Planet sizes, orbital distances, and visual perspective are
intentionally adjusted for usability and presentation.

Dragging planets modifies the local visualization only.
Refreshing restores positions derived from the API.

The mobile application has been manually tested on an iPhone 15
using Expo Go. Android behavior and native release builds
have not been independently verified.
