# Utilpedia Standard Library

A **TypeScript-first** collection of domain-focused utility libraries, designed for **browser and Node.js/Bun** with **explicit environment entrypoints** and **excellent IntelliSense documentation**.

## Philosophy

Utilpedia enforces **environment-explicit imports** to prevent accidental runtime errors:

```ts
// ✅ Correct: explicit environment entrypoint
import { clamp, lerp, degToRad } from "@utilpedia/math/core";
import { randomInt } from "@utilpedia/math/node";

// ❌ Wrong: bare import will throw an error
import { clamp } from "@utilpedia/math";
```

Each package exposes **three entrypoints**:

| Entrypoint | Environment | What it contains                                    |
| ---------- | ----------- | --------------------------------------------------- |
| `/core`    | Isomorphic  | Pure utilities—no DOM, no Node builtins             |
| `/browser` | Browser     | DOM/Web APIs + all core exports                     |
| `/node`    | Node.js/Bun | Node builtins (crypto, fs, etc.) + all core exports |

This ensures your code never accidentally imports browser code into Node.js or vice versa.

## Available Packages

| Package           | Description                                       | Status       |
| ----------------- | ------------------------------------------------- | ------------ |
| `@utilpedia/math` | Mathematical utilities, statistics, interpolation | ✅ Available |

## Installation

Install directly from GitHub using your preferred package manager:

```bash
# npm
npm install github:utilpedia/utilpedia#v0.1.0

# pnpm
pnpm add github:utilpedia/utilpedia#v0.1.0

# yarn
yarn add github:utilpedia/utilpedia#v0.1.0

# bun
bun add github:utilpedia/utilpedia#v0.1.0
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@utilpedia/math": "github:utilpedia/utilpedia#v0.1.0"
  }
}
```

> **Note:** Always pin to a version tag (e.g., `#v0.1.0`) rather than `main` for stability.

## Quick Start

### Core Utilities (Isomorphic)

Works everywhere—browser, Node.js, Bun, Deno, workers:

```ts
import {
  clamp,
  lerp,
  inverseLerp,
  mean,
  median,
  sum,
  min,
  max,
  degToRad,
  radToDeg,
  normalizeAngle,
} from "@utilpedia/math/core";

// Clamp a value to a range
const health = clamp(damage, 0, 100);

// Linear interpolation for animations
const position = lerp(startX, endX, progress);

// Statistics
const average = mean([10, 20, 30, 40, 50]); // 30
const middle = median([1, 5, 2, 8, 3]); // 3
const total = sum([1, 2, 3, 4, 5]); // 15

// Angle conversions (works everywhere, commonly used with Canvas/WebGL)
ctx.rotate(degToRad(45));
const rotation = normalizeAngle(currentRotation + delta);
```

### Browser Utilities

The `/browser` entrypoint re-exports all `/core` utilities, plus any browser-specific utilities that require DOM or Web APIs.

```ts
// All core utilities are available from /browser
import { clamp, degToRad } from "@utilpedia/math/browser";
```

> **Note:** Currently, `@utilpedia/math` has no browser-specific utilities—all math functions are isomorphic and live in `/core`. The `/browser` entrypoint exists for future browser-specific additions and for consistency with the entrypoint pattern.

### Node.js Utilities

For server-side and CLI applications:

```ts
import { randomInt, randomBytes } from "@utilpedia/math/node";

// Cryptographically secure random integer
const diceRoll = randomInt(1, 6);
const port = randomInt(1024, 65535);

// Generate random bytes for tokens/keys
const key = randomBytes(32);
const token = Buffer.from(randomBytes(16)).toString("hex");
```

## Import Rules

The following diagram shows what each entrypoint can import:

```
┌─────────────────────────────────────────────────────────────┐
│                        /core                                │
│  • Can only import from other packages' /core               │
│  • No DOM globals (window, document)                        │
│  • No Node builtins (fs, path, crypto)                      │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│        /browser         │     │          /node          │
│  • Imports /core ✓      │     │  • Imports /core ✓      │
│  • DOM APIs allowed     │     │  • Node builtins ✓      │
│  • No Node builtins ✗   │     │  • No DOM APIs ✗        │
│  • No /node imports ✗   │     │  • No /browser imports ✗│
└─────────────────────────┘     └─────────────────────────┘
```

## API Documentation

All public exports include comprehensive TSDoc documentation with:

- Short summary and detailed description
- `@param` and `@returns` documentation
- `@example` blocks with runnable code
- `@throws` documentation for error conditions
- `@remarks` for edge cases, precision notes, and performance characteristics

Simply hover over any function in your IDE to see the full documentation.

## Development

### Prerequisites

- [Bun](https://bun.sh) (v1.0+)

### Setup

```bash
cd stdlib
bun install
```

### Scripts

```bash
# Build all packages
bun run build

# Run tests
bun run test

# Run tests in watch mode
bun run test:watch

# Type check
bun run typecheck

# Lint
bun run lint
bun run lint:fix
```

### Project Structure

```
stdlib/
├── packages/
│   └── math/
│       ├── src/
│       │   ├── core/       # Isomorphic utilities
│       │   ├── browser/    # Browser-specific utilities
│       │   └── node/       # Node.js-specific utilities
│       ├── test/
│       │   ├── core/
│       │   ├── browser/
│       │   └── node/
│       ├── dist/           # Built output (committed)
│       └── package.json
├── package.json            # Workspace root
├── tsconfig.json
├── eslint.config.js
└── vitest.config.ts
```

## Contributing

### Requirements for New Exports

Every public export must have:

1. **Strict TypeScript types**
2. **Complete TSDoc documentation**:
   - Summary (1-2 sentences)
   - `@param` for each parameter
   - `@returns` description
   - At least one `@example`
   - `@throws` if applicable
   - `@remarks` for edge cases
3. **At least one unit test**
4. **Correct entrypoint placement** (core/browser/node)

### Stability Tags

Use these TSDoc tags to indicate API stability:

- `@public` — Stable, supported API
- `@experimental` — May change without notice
- `@internal` — Not exported, implementation detail

### PR Checklist

- [ ] Public exports are documented with TSDoc
- [ ] Examples are included and runnable
- [ ] Tests are added for new functionality
- [ ] No environment leakage (core importing node builtins, etc.)
- [ ] `bun run lint` passes
- [ ] `bun run typecheck` passes
- [ ] `bun run test` passes

## License

MIT
