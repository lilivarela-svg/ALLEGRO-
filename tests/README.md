# Tests

This directory contains all automated tests for the ALLEGRO- project.

## Directory layout

```
tests/
├── unit/               # Pure function / module tests — no external I/O
│   └── *.test.js
├── integration/        # Tests spanning multiple modules or requiring I/O
│   └── *.test.js
├── helpers/            # Shared fixtures, factories, and custom matchers
│   └── *.js
└── README.md           # This file
```

## Running tests

```bash
# Run the full suite with coverage
npm test

# Run only unit tests
npm run test:unit

# Run only integration tests
npm run test:integration

# Watch mode (re-runs on file changes)
npm run test:watch
```

## Conventions

| Rule | Detail |
|------|--------|
| **File naming** | `<module>.test.js` mirroring the path in `src/` |
| **`describe` blocks** | Named after the module or class under test |
| **`it` strings** | Plain-English sentence describing one behaviour |
| **AAA pattern** | Each test is structured as Arrange → Act → Assert |
| **Isolation** | Use `beforeEach` to reset shared state; never share mutable state across tests |
| **No skipped tests** | Do not use `it.skip` or `xit` to suppress failures |
| **No source changes** | Tests must never modify files outside `tests/` |

## Coverage targets

| Metric | Target |
|--------|--------|
| Lines | ≥ 90 % |
| Branches | ≥ 85 % |
| Functions | 100 % |
