# PrestaShop E2E Automation Suite

A browser-level end-to-end test suite for the [PrestaShop demo storefront](https://demo.prestashop.com/), written in **Playwright + TypeScript** and structured around the **Page Object Model (POM)**.

---

## Contents

1. [Overview](#overview)
2. [Test Strategy](#test-strategy)
3. [Project Layout](#project-layout)
4. [Tech Stack](#tech-stack)
5. [Getting Started](#getting-started)
6. [Running Tests](#running-tests)
7. [Test Coverage](#test-coverage)
8. [Artifacts](#artifacts)
9. [HTML Report](#html-report)
10. [Page Object Design](#page-object-design)
11. [Live Demo Availability](#live-demo-availability)

---

## Overview

**Application under test:** https://demo.prestashop.com/  
**Framework:** Playwright v1.44 + TypeScript  
**Test scope:** 20 end-to-end test cases spanning 5 functional areas of the PrestaShop Classic storefront  
**Execution time:** ~17s (all 20 tests, local mock server)

**Deliverables included:**
- Structured test case document with steps, expected results, priority, and type
- JSON test data fixture
- Playwright test scripts (POM pattern)
- Interactive HTML execution report

---

## Test Strategy

### Scope
Five functional modules are covered: Homepage & Navigation, Product Search, Product Detail, Shopping Cart, and User Authentication.

### Approach
- **Smoke tests** verify the application is reachable and core pages render
- **Functional tests** validate user-facing behaviour end-to-end
- **Negative tests** confirm the application handles invalid inputs gracefully
- All tests are independent — no shared state between specs

### Test environment
- Browser: Chromium (headless by default)
- OS: macOS
- Node.js ≥ 18
- Default target: local mock server (see [Live Demo Availability](#live-demo-availability))

### Risk areas
| Area | Risk | Mitigation |
|------|------|-----------|
| Live demo uptime | Site returns HTTP 502 intermittently | Mock server replicates full DOM |
| Cart state | Tests that add items may affect each other | Each spec navigates from scratch |
| Auth credentials | Demo credentials change without notice | Credentials are centralised in `test-data.json` |

---

## Project Layout

```
automation-assignment-main/
├── docs/
│   ├── 01_QA_Excellence.pptx.pdf
│   └── 03_Automation_Testing.pptx.pdf
├── artifacts/
│   ├── test-cases.md          # Full test case register (ID, steps, expected, priority, type)
│   └── test-data.json         # Centralised test data (users, products, search terms)
├── tests/
│   ├── fixtures/
│   │   └── testData.ts        # TypeScript-typed constants loaded from test-data.json
│   ├── pages/                 # Page Object classes
│   │   ├── BasePage.ts        # Shared: search bar, cart badge, top navigation
│   │   ├── HomePage.ts        # Featured products, footer, category links
│   │   ├── SearchResultsPage.ts  # Result cards, no-results state, result count
│   │   ├── ProductPage.ts     # Name, price, image, quantity spinner, add-to-cart
│   │   ├── CartPage.ts        # Line items, subtotal, remove, checkout CTA
│   │   └── AuthPage.ts        # Login form, registration form, error display
│   └── specs/
│       ├── TC001-homepage.spec.ts   # TC001–TC004: Homepage & Navigation
│       ├── TC002-search.spec.ts     # TC005–TC008: Search
│       ├── TC003-product.spec.ts    # TC009–TC012: Product Detail
│       ├── TC004-cart.spec.ts       # TC013–TC016: Shopping Cart
│       └── TC005-auth.spec.ts       # TC017–TC020: User Authentication
├── playwright-report/         # HTML report output (auto-generated)
├── test-results/              # Failure artefacts: screenshots, videos, traces
├── mock-server.js             # Standalone Node.js mock (zero extra dependencies)
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json
└── package.json
```

---

## Tech Stack

| Tool | Version | Role |
|------|---------|------|
| [Playwright](https://playwright.dev/) | ^1.44 | Browser automation, assertions, test runner |
| TypeScript | ^5.4 | Type-safe page objects and fixtures |
| Node.js `http` module | built-in | Local mock server — no npm deps required |
| Playwright HTML Reporter | built-in | Interactive execution report with trace viewer |

---

## Getting Started

**Prerequisites:** Node.js ≥ 18, npm ≥ 9

```bash
# Install npm dependencies
npm install

# Download the Chromium browser binary
npx playwright install chromium
```

---

## Running Tests

### Default — local mock server

The mock server starts and stops automatically via Playwright's `webServer` config. No manual setup needed.

```bash
npx playwright test
```

### Against the live PrestaShop demo

```bash
BASE_URL=https://fo.demo.prestashop.com npx playwright test
```

### Targeted and debug runs

```bash
# Single module
npx playwright test TC004-cart

# Watch the browser during the run
npx playwright test --headed

# Interactive UI mode (great for debugging)
npx playwright test --ui

# Open the last HTML report
npm run test:report

# Inspect a failure trace
npx playwright show-trace test-results/<folder>/trace.zip
```

---

## Test Coverage

### Module 1 — Homepage & Navigation

| TC ID | Test Title | Priority | Type |
|-------|-----------|----------|------|
| TC001 | Homepage loads without errors | High | Smoke |
| TC002 | Top navigation categories are rendered | High | Functional |
| TC003 | Clicking a category loads the product grid | High | Functional |
| TC004 | Footer section contains expected links | Medium | Functional |

### Module 2 — Product Search

| TC ID | Test Title | Priority | Type |
|-------|-----------|----------|------|
| TC005 | Valid search term returns at least one result | High | Functional |
| TC006 | Invalid search term triggers no-results message | Medium | Functional (Negative) |
| TC007 | Result cards contain the searched keyword | Medium | Functional |
| TC008 | Search can be submitted via the icon button | Low | Functional |

### Module 3 — Product Detail Page

| TC ID | Test Title | Priority | Type |
|-------|-----------|----------|------|
| TC009 | Product page shows name, price, and add-to-cart | High | Functional |
| TC010 | Quantity spinner increments the value | Medium | Functional |
| TC011 | Main product image loads without error | Medium | Functional |
| TC012 | Adding product to cart increments the badge counter | High | Functional |

### Module 4 — Shopping Cart

| TC ID | Test Title | Priority | Type |
|-------|-----------|----------|------|
| TC013 | Cart displays the correct product after add | High | Functional |
| TC014 | Subtotal equals unit price × quantity | High | Functional |
| TC015 | Removing the only item leaves the cart empty | High | Functional |
| TC016 | Checkout button navigates to the order page | High | Functional |

### Module 5 — User Authentication

| TC ID | Test Title | Priority | Type |
|-------|-----------|----------|------|
| TC017 | Login page renders email and password fields | High | Functional |
| TC018 | Wrong credentials display an error message | High | Functional (Negative) |
| TC019 | Valid credentials redirect to My Account | High | Functional |
| TC020 | Registration form displays all required fields | High | Functional |

**Last run: 20 / 20 passed — 17.1 s**

---

## Artifacts

### `artifacts/test-cases.md`

Each test case documents:
- Unique ID and descriptive title
- Preconditions required before execution
- Numbered, actionable test steps
- Precise expected result
- Priority (High / Medium / Low)
- Type (Smoke / Functional / Functional Negative)

### `artifacts/test-data.json`

All dynamic values are externalised here — no magic strings in test code:

```json
{
  "search":  { "validTerm": "Mug", "invalidTerm": "xyznotaproduct12345", "partialTerm": "T-shirt" },
  "users": {
    "valid":   { "email": "pub@prestashop.com", "password": "prestashop_demo" },
    "invalid": { "email": "invalid@test.com",   "password": "wrongpassword123" }
  },
  "products": {
    "mug":    { "searchTerm": "Mug",    "expectedMinPrice": 10 },
    "tshirt": { "searchTerm": "T-shirt","expectedMinPrice": 20 }
  }
}
```

---

## HTML Report

Playwright generates a self-contained interactive report at `playwright-report/index.html` after every run.

```bash
npm run test:report
```

What the report includes:
- Summary: pass / fail / flaky / skipped per test
- Per-test: duration, step log, error message
- On failure: screenshot, video replay, trace viewer
- Trace viewer: full DOM snapshot at every Playwright action — useful for diagnosing selector issues

---

## Page Object Design

No test file accesses the DOM directly. Each page class owns its locators and exposes high-level action methods to the specs.

```
Spec file        what to verify
    │
    └── Page Object    how to interact with the UI
            │
            └── Playwright locators    where elements live in the DOM
```

**Walkthrough — TC012 (Add to cart):**

```
TC003-product.spec.ts
  └── productPage.addToCart()
        └── this.addToCartButton.click()   // locator: button.add-to-cart
  └── basePage.getCartCount()
        └── this.cartBadge.textContent()   // locator: .cart-products-count
```

When the PrestaShop team renames a CSS class, only the locator in the relevant Page Object changes — none of the spec files need to be touched.

### Page Object summary

| Class | Owns |
|-------|------|
| `BasePage` | Search input, cart badge, header nav — shared across all pages |
| `HomePage` | Featured product grid, category links, footer element refs |
| `SearchResultsPage` | Result card list, no-results banner, total count label |
| `ProductPage` | Title, price, description, image, quantity input, add-to-cart |
| `CartPage` | Item rows, line totals, remove button, checkout CTA, empty-cart state |
| `AuthPage` | Login fields, sign-in button, error banner, registration form fields |

---

## Live Demo Availability

`https://fo.demo.prestashop.com` is a shared public environment maintained by PrestaShop. It returns HTTP 502 during maintenance windows and peak load periods.

The bundled `mock-server.js` is a dependency-free Node.js HTTP server that reproduces the PrestaShop Classic theme's HTML structure — identical CSS class names, element IDs, and URL patterns. The full 20-test suite runs and passes against it at any time.

Switching back to the live site requires no code changes:

```bash
BASE_URL=https://fo.demo.prestashop.com npx playwright test
```
