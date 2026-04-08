# POM Playwright POC - Automation Framework

## Project Overview

This is a comprehensive Playwright automation framework built with TypeScript implementing the **Page Object Model (POM)** pattern. It includes Allure reporting, parallel execution support, and 10 comprehensive test cases for a practice login application.

## Tech Stack

- **Playwright**: Cross-browser automation library
- **TypeScript**: Type-safe test development
- **Page Object Model**: Maintainable test structure
- **Allure Reports**: Beautiful test reporting
- **Parallel Execution**: Multi-browser and multi-worker support

## Project Structure

```
POM_Playwright_POC/
├── src/
│   ├── pages/
│   │   ├── BasePage.ts          # Base class for all pages
│   │   └── LoginPage.ts         # Login page POM
│   ├── utils/
│   │   └── testData.ts          # Test data and constants
│   └── config/
├── tests/
│   ├── e2e/
│   │   └── login.test.ts        # Login test cases
│   └── fixtures.ts              # Test fixtures
├── allure-results/              # Allure report results
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
└── playwright.config.ts         # Playwright configuration
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Test Cases

### Test Suite Summary
All 10 test cases focus on login functionality with comprehensive coverage:

| TC # | Test Case | Tags |
|------|-----------|------|
| TC001 | Login with valid credentials | @regression @smoke @login-feature |
| TC002 | Login with invalid username | @regression @smoke @login-feature |
| TC003 | Login with invalid password | @regression @smoke @login-feature |
| TC004 | Empty username field | @regression @login-feature |
| TC005 | Empty password field | @regression @login-feature |
| TC006 | Both fields empty | @regression @login-feature |
| TC007 | Logout functionality | @regression @smoke @login-feature |
| TC008 | Username input validation | @regression @login-feature |
| TC009 | Password field security | @regression |
| TC010 | Submit button functionality | @regression @smoke @login-feature |

### Tag Distribution
- **@regression**: All 10 test cases
- **@smoke**: 5 test cases (TC001, TC002, TC003, TC007, TC010)
- **@login-feature**: 8 test cases (TC001-TC008, TC010)

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Regression Tests
```bash
npm run test:regression
```

### Run Smoke Tests
```bash
npm run test:smoke
```

### Run Login Feature Tests
```bash
npm run test:login
```

### Run with Parallel Execution (4 workers)
```bash
npm run test:parallel
```

### Debug Mode
```bash
npm run test:debug
```

## Allure Reports

### Generate Report
```bash
npm run allure:generate
```

### Open Report
```bash
npm run allure:report
```

### Clean Report
```bash
npm run allure:clean
```

## Parallel Execution Configuration

The framework is configured for parallel execution:

- **Max Workers**: 4 (configurable in playwright.config.ts)
- **Browsers**: Chromium, Firefox, WebKit (can be disabled in config)
- **Fully Parallel**: Tests run independently without test-level sequencing

## Page Object Model Structure

### BasePage (src/pages/BasePage.ts)
Base class containing common functionality:
- Navigation
- Screenshot capture
- URL and title retrieval
- Element waiting

### LoginPage (src/pages/LoginPage.ts)
Extended from BasePage with login-specific functionality:
- **Locators using getBy methods**:
  - `usernameInput`: `getByRole('textbox', { name: /username/i })`
  - `passwordInput`: `getByRole('textbox', { name: /password/i })`
  - `submitButton`: `getByRole('button', { name: /submit/i })`
  - `logoutButton`: `getByRole('button', { name: /log out/i })`
  - `errorMessage`: By ID selector
  - `successMessage`: By class selector

- **Key Methods**:
  - `login()`: Performs complete login flow
  - `enterUsername()`: Enters username
  - `enterPassword()`: Enters password
  - `clickSubmitButton()`: Submits form
  - `getErrorMessage()`: Retrieves error text
  - `isErrorMessageDisplayed()`: Checks error visibility
  - `isSuccessMessageDisplayed()`: Checks success message

## Locator Strategy

Uses Playwright Best Practice getBy methods:
- `getByRole()`: For buttons, textbox inputs (Most Recommended)
- `getByPlaceholder()`: For input fields
- `locator()`: For ID and class selectors as fallback

## Test Data

### Test Credentials
- **Valid Username**: student
- **Valid Password**: Password123
- **Valid URL After Login**: /logged-in-successfully/

### Test Data File: src/utils/testData.ts
Contains:
- Valid and invalid credentials
- Empty field scenarios
- Expected error messages
- URLs

## Features

✅ Page Object Model design pattern
✅ TypeScript for type safety
✅ Allure report integration
✅ Parallel execution support
✅ Cross-browser testing (Chromium, Firefox, WebKit)
✅ Screenshot on failure
✅ Video recording on failure
✅ Trace recording for debugging
✅ getBy methods for accessible locators
✅ Test step organization with test.step()
✅ Proper tag management for test filtering

## CI/CD Integration

The framework is ready for CI/CD pipelines:
- Configuration checks for CI environment
- Retry logic for flaky tests in CI
- Single worker execution in CI mode
- Allure results generation for reporting

## Troubleshooting

### Tests Failing to Run
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx playwright install
```

### Allure Report Not Generating
```bash
# Ensure allure-commandline is installed
npm install allure-commandline --save-dev
```

### Parallel Execution Issues
Check `playwright.config.ts` and adjust worker count based on system resources.

## Best Practices Implemented

1. **Separation of Concerns**: Page logic separated from test logic
2. **DRY Principle**: Reusable methods in BasePage
3. **Test Data Management**: Centralized test data in testData.ts
4. **Accessibility First**: Using getByRole for semantic selectors
5. **Proper Waiting**: Using waitForLoadState() for network waits
6. **Step Organization**: Tests organized with test.step() for better reporting
7. **Error Handling**: Meaningful error messages and assertions

## Future Enhancements

- Add additional page objects for other features
- Implement custom reporters
- Add API testing with Playwright
- Introduce visual regression testing
- Add performance monitoring
- Create custom fixtures for database setup/teardown

---

**Author**: Automation Framework
**Framework Version**: 1.0.0
**Last Updated**: 2024
