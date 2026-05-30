# AI Failure Analyzer

A Playwright automation framework that uses Claude AI to automatically analyze test failures and suggest fixes.

When a test fails, the framework captures the error, console logs, and network failures, sends them to a local AI server, and prints a detailed root cause analysis with fix recommendations to the terminal and a log file.

---

## Project Structure

```
AI_Failure_Analyzer/
├── tests/                        # Playwright test specs
│   ├── login.spec.ts
│   ├── loginUsingBeforeAll.spec.ts
│   └── example.spec.ts
├── pages/                        # Page Object Models
│   └── BasePage.ts
├── utils/
│   └── logger.ts                 # Log collector utility
├── ai-analyzer/                  # AI analysis server
│   ├── server.js                 # Express server (port 3001)
│   ├── claudeService.js          # Claude API integration
│   ├── logs/                     # Failure analysis log files
│   └── .env                      # API key (not committed)
├── reports/                      # Playwright reports
│   ├── html/
│   ├── test-results/
│   └── results.json
└── playwright.config.ts
```

---

## Prerequisites

- Node.js v18+
- Anthropic API key — get one at https://console.anthropic.com

---

## Setup

**1. Install root dependencies**
```bash
npm install
```

**2. Install ai-analyzer dependencies**
```bash
cd ai-analyzer
npm install
```

**3. Add your API key**

Create/edit `ai-analyzer/.env`:
```
CLAUDE_API_KEY=sk-ant-your-key-here
```

**4. Install Playwright browsers**
```bash
npx playwright install
```

---

## Running Tests

**Terminal 1 — Start the AI analyzer server**
```bash
cd ai-analyzer
node -r dotenv/config server.js
```

**Terminal 2 — Run tests**
```bash
# All tests
npm test

# Specific file
npx playwright test tests/login.spec.ts

# With browser visible
npx playwright test --headed

# Open HTML report after run
npm run test:report
```

---

## How AI Analysis Works

When a test fails, the `afterEach` hook sends the failure data to the AI server:

```ts
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await fetch('http://localhost:3001/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: testInfo.error?.message,
        logs: collectedLogs,
        network: failedRequests
      })
    });
  }
});
```

Claude analyzes the failure and responds with:
1. **Root cause** — what actually went wrong
2. **Failure type** — flaky test, app bug, or test code issue
3. **Fix recommendation** — concrete steps to resolve it

Analysis is printed to the terminal and saved to `ai-analyzer/logs/failure-<timestamp>.log`.

---

## Configuration

Key settings in `playwright.config.ts`:

| Setting | Value |
|---|---|
| Test directory | `./tests` |
| Browsers | Chromium, Firefox, WebKit |
| Workers | 1 (sequential) |
| Retries | 1 |
| Screenshots | On failure |
| Video | Retained on failure |
| Trace | On first retry |
| Reports | HTML + JSON in `./reports/` |
