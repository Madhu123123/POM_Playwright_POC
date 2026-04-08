# Quick Start Guide

## 5-Minute Setup

### 1. Install Dependencies
```bash
cd POM_Playwright_POC
npm install
```

### 2. Install Browsers
```bash
npx playwright install
```

### 3. Run Tests
```bash
# Windows
run-tests.bat all

# Linux/Mac
./run-tests.sh all
```

---

## Command Cheat Sheet

### Quick Commands
```bash
# All tests
npm test

# Regression tests only
npm run test:regression

# Smoke tests only
npm run test:smoke

# Login feature tests
npm run test:login

# Parallel execution
npm run test:parallel

# Debug mode
npm run test:debug

# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:report

# Clean Allure reports
npm run allure:clean
```

---

## Key Files

| File | Purpose |
|------|---------|
| `src/pages/LoginPage.ts` | Login page POM with locators and methods |
| `src/pages/BasePage.ts` | Base class with common functionality |
| `src/utils/testData.ts` | Test data and constants |
| `src/utils/helpers.ts` | Helper utility functions |
| `tests/e2e/login.test.ts` | 10 login test cases |
| `playwright.config.ts` | Playwright configuration (parallel, browsers, etc.) |
| `package.json` | NPM dependencies and scripts |
| `.github/workflows/playwright.yml` | GitHub Actions CI/CD |

---

## Test Cases at a Glance

### All 10 Test Cases

| # | Test Case | Tags |
|---|-----------|------|
| 1 | Positive login | `@regression` `@smoke` `@login-feature` |
| 2 | Invalid username | `@regression` `@smoke` `@login-feature` |
| 3 | Invalid password | `@regression` `@smoke` `@login-feature` |
| 4 | Empty username | `@regression` `@login-feature` |
| 5 | Empty password | `@regression` `@login-feature` |
| 6 | Both fields empty | `@regression` `@login-feature` |
| 7 | Logout functionality | `@regression` `@smoke` `@login-feature` |
| 8 | Username input validation | `@regression` `@login-feature` |
| 9 | Password field security | `@regression` |
| 10 | Submit button functionality | `@regression` `@smoke` `@login-feature` |

---

## Parallel Execution

### Local Parallel Run (4 workers, 3 browsers)
```bash
npm run test:parallel
# ~12 parallel processes running simultaneously
# Time: 2-5 minutes total
```

### CI/CD Parallel Run (GitHub Actions)
```bash
# Automatically runs on push/PR
# 12 parallel jobs (3 browsers × 4 shards)
# Time: 3-5 minutes total
```

### Serial Run (1 worker, 1 browser)
```bash
npx playwright test --workers=1
# Tests run one by one
# Time: 10-15 minutes total
```

---

## Test Execution Examples

### Run Smoke Tests in Parallel
```bash
npm run test:smoke
# Runs 5 quick tests in parallel
# Time: ~1 minute
```

### Run Full Regression in Parallel
```bash
npm run test:regression
# Runs all 10 tests in parallel
# Time: ~2-3 minutes
```

### Run Login Feature Tests
```bash
npm run test:login
# Runs 8 login-specific tests
# Time: ~1-2 minutes
```

### Debug a Specific Test
```bash
npx playwright test --debug --grep TC001
# Opens Playwright Inspector
# Run test step-by-step
```

---

## Reports

### View HTML Report
```bash
npm test
# Opens: playwright-report/index.html automatically
```

### View Allure Report
```bash
npm run allure:generate
npm run allure:report
# Opens Allure dashboard
```

---

## Project Structure

```
POM_Playwright_POC/
├── src/
│   ├── pages/
│   │   ├── BasePage.ts          # Base page class
│   │   └── LoginPage.ts         # Login page POM
│   ├── config/
│   ├── utils/
│   │   ├── testData.ts          # Test data
│   │   └── helpers.ts           # Helper functions
├── tests/
│   ├── e2e/
│   │   └── login.test.ts        # 10 test cases
│   └── fixtures.ts              # Test fixtures
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI/CD configuration
├── playwright.config.ts         # Playwright config
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── README.md                    # Full documentation
├── PARALLEL_EXECUTION.md        # Parallel execution guide
├── TAG_BASED_TESTING.md         # Tag filtering guide
├── run-tests.sh                # Linux/Mac test runner
├── run-tests.bat              # Windows test runner
└── .gitignore                  # Git ignore rules
```

---

## What's Included

✅ **Page Object Model**
- BasePage with common methods
- LoginPage with all locators and actions
- getByRole, getByPlaceholder for accessible selectors

✅ **10 Comprehensive Test Cases**
- Positive login test
- Invalid username test
- Invalid password test
- Empty field tests
- Logout functionality
- Input validation tests
- Security tests
- UI element tests

✅ **Tag Management**
- All 10 with `@regression`
- 5 with `@smoke`
- 8 with `@login-feature`
- Run by tag: `npm run test:regression|smoke|login`

✅ **Parallel Execution**
- 4 parallel workers (configurable)
- 3 browser support (Chromium, Firefox, WebKit)
- GitHub Actions with matrix strategy
- Local and CI/CD configurations

✅ **Allure Reporting**
- Beautiful test reports
- View results with `npm run allure:report`
- Screenshots and videos on failure
- Test history tracking

✅ **Developer Tools**
- TypeScript for type safety
- Helper utilities and fixtures
- Debug mode: `npm run test:debug`
- HTML reports
- Trace files for debugging

---

## Common Issues & Solutions

### Issue: Tests not found
```bash
npm install
npx playwright install
```

### Issue: Allure not generating
```bash
npm install allure-commandline --save-dev
npm run allure:generate
```

### Issue: Permission denied on shell script
```bash
chmod +x run-tests.sh
./run-tests.sh all
```

### Issue: Port already in use
```bash
# Clear playwright processes
taskkill /F /IM chrome.exe   # Windows
killall Chrome                # Mac
killall chrome                # Linux
```

---

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Install browsers: `npx playwright install`
3. ✅ Run tests: `npm test`
4. ✅ View report: `npm run allure:report`
5. 📚 Read full docs: See `README.md`, `PARALLEL_EXECUTION.md`, `TAG_BASED_TESTING.md`

---

## Need Help?

📖 Check these documents:
- `README.md` - Complete framework documentation
- `PARALLEL_EXECUTION.md` - Parallel execution guide
- `TAG_BASED_TESTING.md` - Tag filtering guide
- `playwright.config.ts` - Configuration options

---

Happy Testing! 🎉
