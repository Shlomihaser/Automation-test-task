# Jones Automation Exercise

Home assignment: a small Playwright test that fills out a form on `https://test.netlify.app/`, takes a screenshot, submits, and verifies the thank-you page.

## Setup

```bash
npm install
npx playwright install
```

## Run

```bash
npx playwright test
```

Run just the assignment test:

```bash
npx playwright test tests/automation.spec.ts
```

View the HTML report:

```bash
npx playwright show-report
```

## What the test does

1. Opens `https://test.netlify.app/`
2. Fills Name, Email, Phone, Company, and Website
3. Changes Number of Employees from `1-10` to `51-500`
4. Saves a screenshot to `test-page-screenshot.png`
5. Clicks "Request a call back"
6. Asserts the thank-you heading is visible and logs to the console

## Files

- [tests/automation.spec.ts](tests/automation.spec.ts) — the assignment test
- [tests/example.spec.ts](tests/example.spec.ts) — default Playwright example, left as-is
- [playwright.config.ts](playwright.config.ts) — runs on Chromium, Firefox, and WebKit
