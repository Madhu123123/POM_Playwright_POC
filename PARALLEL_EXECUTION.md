# Parallel Execution Guide

## Overview

This framework supports advanced parallel execution across multiple dimensions:
- **Multi-worker**: Run tests on 4 parallel workers
- **Multi-browser**: Run tests across Chromium, Firefox, and WebKit simultaneously
- **Sharded Execution**: Distribute tests across CI machines
- **Tag-based**: Run specific test suites in parallel

## Configuration

### Default Parallel Settings (playwright.config.ts)

```typescript
{
  fullyParallel: true,        // Run tests in parallel
  workers: 4,                 // 4 parallel workers
  projects: [
    { name: 'chromium' },
    { name: 'firefox' },
    { name: 'webkit' }
  ]
}
```

### Adjusting Worker Count

Edit `playwright.config.ts`:

```typescript
workers: process.env.CI ? 1 : 4,  // 1 worker in CI, 4 locally
```

Or pass at runtime:
```bash
npx playwright test --workers=2
```

## Running Tests in Parallel

### All Tests (4 workers, 3 browsers)
```bash
npm test
# or
npm run test:parallel
```

### Regression Tests in Parallel
```bash
npm run test:regression
# Runs: npx playwright test --grep @regression --workers=4
```

### Smoke Tests in Parallel
```bash
npm run test:smoke
# Runs: npx playwright test --grep @smoke --workers=4
```

### Login Feature Tests in Parallel
```bash
npm run test:login
# Runs: npx playwright test --grep @login-feature --workers=4
```

### Single Worker (Serial Execution)
```bash
npx playwright test --workers=1
```

### Using Run Scripts

#### Linux/Mac:
```bash
chmod +x run-tests.sh
./run-tests.sh all          # All tests parallel
./run-tests.sh regression   # Regression tests
./run-tests.sh smoke        # Smoke tests
./run-tests.sh login        # Login feature tests
./run-tests.sh serial       # All tests serial
./run-tests.sh report       # Generate and open Allure
```

#### Windows:
```bash
run-tests.bat all           # All tests parallel
run-tests.bat regression    # Regression tests
run-tests.bat smoke         # Smoke tests
run-tests.bat login         # Login feature tests
run-tests.bat serial        # All tests serial
run-tests.bat report        # Generate and open Allure
```

## CI/CD Parallel Execution

### GitHub Actions Matrix Strategy

The workflow in `.github/workflows/playwright.yml` uses matrix strategy:

```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
    shard: [1, 2, 3, 4]
```

This creates 12 parallel jobs (3 browsers × 4 shards):

```bash
npx playwright test --project=chromium --shard=1/4
npx playwright test --project=chromium --shard=2/4
npx playwright test --project=chromium --shard=3/4
npx playwright test --project=chromium --shard=4/4
# ... repeat for firefox and webkit
```

### Expected CI Execution Flow

1. **Main Test Job** (12 parallel jobs)
   - Tests run across 3 browsers
   - Each browser runs tests on 4 shards
   - Total: 12 concurrent executions

2. **Allure Report Job** (depends on main)
   - Collects all results
   - Generates combined report

3. **Tag-specific Jobs** (parallel to main)
   - Regression tests
   - Smoke tests
   - Login feature tests

## Performance Optimization

### Factors Affecting Parallel Speed

1. **Worker Count**: More workers = faster (diminishing returns)
2. **Browser Count**: 3 browsers × worker count = total processes
3. **System Resources**: CPU cores, RAM
4. **Network**: App response times

### Optimal Configuration

```bash
# For 8 core CPU
--workers=4      # 4 × 3 browsers = 12 parallel processes

# For 4 core CPU
--workers=2      # 2 × 3 browsers = 6 parallel processes

# For 2 core CPU
--workers=1      # 1 × 3 browsers = 3 parallel processes
```

### Reducing Browser Count

Edit `playwright.config.ts` to test fewer browsers:

```typescript
projects: [
  { name: 'chromium' },  // Remove firefox/webkit for faster runs
];
```

## Monitoring Parallel Execution

### HTML Report
```bash
npx playwright test --reporter=html
# Opens: playwright-report/index.html
```

### Allure Report
```bash
npm run allure:generate
npm run allure:report
```

### Console Output
```bash
npx playwright test --reporter=list
```

## Best Practices

### 1. Independent Tests
Ensure tests don't interfere with each other:
```typescript
test.beforeEach(async ({ page }) => {
  // Fresh setup for each test
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
});
```

### 2. Resource Management
Use appropriate timeouts:
```typescript
test.setTimeout(30000); // 30 seconds per test
```

### 3. Failure Handling
Configure proper retry strategies:
```typescript
{
  retries: process.env.CI ? 2 : 1,
}
```

### 4. Monitoring
Use Allure reports to track parallel execution:
```bash
npm run allure:generate
```

## Troubleshooting Parallel Execution

### Issue: Tests Timeout

**Solution**: Increase timeout or reduce workers
```bash
npx playwright test --timeout=60000 --workers=2
```

### Issue: Resource Exhaustion

**Solution**: Reduce worker count
```bash
npx playwright test --workers=2
```

### Issue: Flaky Tests

**Solution**: Enable retries
```bash
npx playwright test --retries=2
```

### Issue: Uneven Job Distribution

**Solution**: Check shard count matches test volume
```bash
npx playwright test --shard=1/4 --grep @regression
```

## Example Execution Scenarios

### Scenario 1: Quick Local Test
```bash
npm run test:smoke --workers=2
# 5 smoke tests × 3 browsers × 2 workers
# Expected time: ~1-2 minutes
```

### Scenario 2: Full CI Suite
```bash
# GitHub Actions with 12 parallel jobs
# Expected time: ~3-5 minutes
```

### Scenario 3: Regression Testing
```bash
npm run test:regression
# 10 regression tests × 3 browsers × 4 workers
# Expected time: ~2-3 minutes
```

---

For more information, see [Playwright Parallel Execution Documentation](https://playwright.dev/docs/test-parallel)
