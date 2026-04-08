# Tag-Based Testing Guide

## Overview

This framework uses tags to organize and run specific test suites. Tags allow you to:
- Run specific test categories
- Filter tests for different environments
- Execute smoke, regression, and feature tests independently
- Generate targeted reports

## Available Tags

### @regression
**Purpose**: Full regression test suite
**Count**: 10 tests
**Usage**: Running before releases, complete validation

#### Test Cases with @regression:
- TC001: Positive login
- TC002: Invalid username
- TC003: Invalid password
- TC004: Empty username
- TC005: Empty password
- TC006: Both fields empty
- TC007: Logout functionality
- TC008: Username input validation
- TC009: Password field security
- TC010: Submit button functionality

### @smoke
**Purpose**: Quick validation of core functionality
**Count**: 5 tests
**Usage**: Quick daily checks, sanity tests

#### Test Cases with @smoke:
- TC001: Positive login ✓
- TC002: Invalid username ✓
- TC003: Invalid password ✓
- TC007: Logout functionality ✓
- TC010: Submit button functionality ✓

### @login-feature
**Purpose**: All login-specific functionality tests
**Count**: 8 tests
**Usage**: Feature-specific validation

#### Test Cases with @login-feature:
- TC001: Positive login ✓
- TC002: Invalid username ✓
- TC003: Invalid password ✓
- TC004: Empty username ✓
- TC005: Empty password ✓
- TC006: Both fields empty ✓
- TC007: Logout functionality ✓
- TC008: Username input validation ✓
- TC010: Submit button functionality ✓

## Running Tests by Tag

### Using npm scripts

```bash
# Run all regression tests
npm run test:regression

# Run all smoke tests
npm run test:smoke

# Run all login feature tests
npm run test:login
```

### Using Playwright CLI

```bash
# Regression tests
npx playwright test --grep @regression

# Smoke tests
npx playwright test --grep @smoke

# Login feature tests
npx playwright test --grep @login-feature

# Multiple tags (OR condition)
npx playwright test --grep "@smoke|@login-feature"

# Exclude tags (negative match)
npx playwright test --grep "^(?!.*@regression)"
```

## Tag Combinations

### Coverage Matrix

| Test | Regression | Smoke | Login Feature |
|------|:----------:|:-----:|:-------------:|
| TC001 | ✓ | ✓ | ✓ |
| TC002 | ✓ | ✓ | ✓ |
| TC003 | ✓ | ✓ | ✓ |
| TC004 | ✓ | | ✓ |
| TC005 | ✓ | | ✓ |
| TC006 | ✓ | | ✓ |
| TC007 | ✓ | ✓ | ✓ |
| TC008 | ✓ | | ✓ |
| TC009 | ✓ | | |
| TC010 | ✓ | ✓ | ✓ |

## Advanced Tag Filtering

### Complex Grep Patterns

```bash
# Tests with @regression AND @smoke
npx playwright test --grep "@regression.*@smoke"

# All @regression except those with @login-feature
npx playwright test --grep "@regression" --grep "^(?!.*@login-feature)"

# Run only non-smoke regression tests
npx playwright test --grep "@regression" --grep "^(?!.*@smoke)"
```

### Using Test Filtering in Code

```typescript
// Skip test based on condition
test.skip(!!process.env.SKIP_SLOW_TESTS, 'TC006 is slow');

// Run only with specific tag
test.only('@smoke', 'Only run smoke tests', async () => {
  // test code
});
```

## CI/CD Tag-Based Execution

### GitHub Actions Separate Jobs

The workflow runs separate jobs for each tag category:

```yaml
jobs:
  test-regression:
    # npx playwright test --grep @regression
    
  test-smoke:
    # npx playwright test --grep @smoke
    
  test-login-feature:
    # npx playwright test --grep @login-feature
```

Each job is independent and can:
- Run in parallel
- Have different retry policies
- Generate separate reports
- Have different timing

## Execution Scenarios

### Scenario 1: Daily Quick Check (Smoke)
```bash
npm run test:smoke
# Time: ~30 seconds - 1 minute
# Validates: Core login functionality works
```

### Scenario 2: Pre-Release (Regression)
```bash
npm run test:regression
# Time: ~3-5 minutes
# Validates: All test cases pass
```

### Scenario 3: Feature Testing (Login Feature)
```bash
npm run test:login
# Time: ~2-3 minutes
# Validates: All login feature tests pass
```

### Scenario 4: Continuous Development
```bash
npx playwright test --workers=1
# Time: ~5-10 minutes (serial)
# Validates: Full suite with debugging
```

## Report Generation by Tag

### Generate Report for Smoke Tests
```bash
npx playwright test --grep @smoke
npm run allure:generate
npm run allure:report
```

### Filter Allure Report
```bash
# After running tests, open Allure and filter by:
# - Tag: @regression
# - Tag: @smoke
# - Tag: @login-feature
```

## Adding New Tags

### Step 1: Define the Tag
Choose a descriptive name:
```
@feature-name
@environment
@priority-high
```

### Step 2: Apply to Tests
```typescript
test('Description @feature-name @priority-high', async () => {
  // test code
});
```

### Step 3: Update Run Script
```bash
# In package.json
"test:feature": "playwright test --grep @feature-name"
```

### Best Practices for Tags

1. **Use lowercase with hyphens**: `@regression`, `@smoke`, `@login-feature`
2. **Be specific**: `@login-feature` not just `@feature`
3. **Use consistently**: Same tag = same meaning everywhere
4. **Document tags**: Update this file when adding new tags
5. **Avoid tag overload**: Limit test to 3-4 tags maximum

## Tag Naming Conventions

| Pattern | Purpose | Example |
|---------|---------|---------|
| @regression | Full regression suite | @regression |
| @smoke | Quick smoke tests | @smoke |
| @feature-* | Feature-specific tests | @login-feature |
| @priority-* | Test priority | @priority-high |
| @environment-* | Environment-specific | @environment-staging |
| @browser-* | Browser-specific | @browser-firefox |

## Troubleshooting Tag Filtering

### No Tests Match Tag
```bash
# Verify tag exists in test
npx playwright test --list --grep @your-tag

# Check tag spelling
# Tags are case-sensitive: @Regression ≠ @regression
```

### Wrong Number of Tests
```bash
# Count tests with tag
npx playwright test --list --grep @regression | wc -l

# View test names with tag
npx playwright test --list --grep @regression
```

### Complex Regex Issues
```bash
# Test grep pattern
npx playwright test --list --grep "pattern" | head
```

## Automation Best Practices

### Test Tag Standards
1. Every test should have `@regression` tag
2. Core tests should have `@smoke` tag
3. Feature tests should have `@feature-*` tag
4. Always document why a test has a tag

### Maintenance
- Review tags quarterly
- Remove unused tags
- Update documentation
- Keep tags schema consistent

---

For more information, see [Playwright Test Filtering Documentation](https://playwright.dev/docs/test-cli#filter-tests-by-title-or-file)
