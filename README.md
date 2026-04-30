# Sauce Demo — Playwright E2E (JavaScript + Page Object Model)

Automated end-to-end tests for [Sauce Demo](https://www.saucedemo.com) using [Playwright](https://playwright.dev/) with JavaScript and the **Page Object Model (POM)**.

## Why Page Object Model?

- **One place for selectors** — if the UI changes, you update page classes, not every test.
- **Readable tests** — specs read like user stories (`login`, `addToCart`, `finishOrder`).
- **Interview-friendly** — interviewers often ask how you structure UI automation; POM is a standard answer.

## Project layout

```
├── data/
│   └── users.json          # Shared test data (credentials, products, checkout info)
├── pages/                  # Page objects (no assertions here — only actions & locators)
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                  # Specs — behavior & assertions
│   ├── login.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node)

## Setup

```bash
npm install
npx playwright install chromium
```

Installs dependencies and the Chromium browser used in `playwright.config.js`.

## Configuration note (Sauce Demo)

Sauce Demo uses the attribute `data-test` for test hooks. Playwright’s `getByTestId()` normally looks for `data-testid`. This project sets `testIdAttribute: 'data-test'` in `playwright.config.js` so `getByTestId('username')` resolves to `[data-test="username"]`.

## Run tests

| Command | What it does |
|--------|----------------|
| `npm test` | Run all tests headlessly (default in CI-like runs). |
| `npm run test:headed` | Run with a visible browser — great while debugging. |
| `npm run report` | Open the last HTML report (after a test run generated it). |

Examples:

```bash
npm test
npm run test:headed
```

## What’s covered

| Area | Spec file | Scenarios |
|------|-----------|-----------|
| Login | `tests/login.spec.js` | Valid login; invalid logins (data-driven from `data/users.json`) |
| Cart | `tests/cart.spec.js` | Add product; remove product |
| Checkout | `tests/checkout.spec.js` | Full checkout through order completion |

## Data-driven testing

`data/users.json` holds:

- Valid user credentials  
- A list of invalid login cases with expected error substrings  
- Checkout customer fields  
- Product `data-test` ids for add/remove buttons  

Invalid login tests loop over `invalidLogins` so new rows in JSON become new test cases without duplicating code.

## CI tips

- Set `CI=1` (or use Playwright’s CI defaults) if you want stricter behavior; this config retries twice on CI and uses a single worker for stability.
- Ensure `npx playwright install --with-deps chromium` (or your target browsers) runs in the pipeline before `npm test`.

## Learning path

1. Open `pages/LoginPage.js` and see how locators and actions are grouped.  
2. Read `tests/login.spec.js` — notice how the test stays short because the page object hides details.  
3. Extend `data/users.json` with another invalid case and re-run `npm test`.  

## License

This project is a learning/demo template; Sauce Demo is owned by Sauce Labs.
