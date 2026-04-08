# Framework Architecture Overview

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                  PLAYWRIGHT TEST FRAMEWORK                       │
│           (Page Object Model + TypeScript)                       │
└─────────────────────────────────────────────────────────────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
           ┌────▼───┐    ┌─────▼────┐    ┌──▼──────┐
           │  Pages │    │ Test     │    │ Reports │
           │ (POM)  │    │ Cases    │    │ (Allure)│
           └────┬───┘    └─────┬────┘    └──┬──────┘
                │              │             │
    ┌───────────┼──────────┐   │             │
    │           │          │   │             │
┌───▼──┐   ┌───▼──┐   ┌──▼─┐  │             │
│Base  │   │Login │   │POM │  │             │
│Page  │   │Page  │   │HUB │  │             │
└──────┘   └──────┘   └────┘  │             │
                   │          │             │
              ┌────▼──────────▼────┐        │
              │  Test Execution    │        │
              │  - Parallel        │ ───────┤
              │  - Serial          │        │
              │  - Tagged          │        │
              └────┬───────────────┘        │
                   │                        │
         ┌─────────┼──────────┐             │
         │         │          │             │
    ┌────▼──┐ ┌───▼──┐ ┌─────▼────┐       │
    │Chrome │ │Firefox│ │WebKit    │       │
    └────────┘ └───────┘ └──────────┘       │
                                            │
                        ┌───────────────────┤
                        │                   │
    ┌───────────────────▼───────────────────▼──┐
    │        Allure Report Generation           │
    │  (Screenshots, Videos, Traces, Metrics)   │
    └──────────────────────────────────────────┘
```

## Component Breakdown

### 1. Page Object Model Layer
```
BasePage (src/pages/BasePage.ts)
├── navigateTo()
├── waitForElement()
├── takeScreenshot()
├── getTitle()
├── getCurrentUrl()
└── waitForNavigation()
      │
      └─→ LoginPage (src/pages/LoginPage.ts)
          ├── Locators (using getBy methods)
          │   ├── usernameInput
          │   ├── passwordInput
          │   ├── submitButton
          │   ├── logoutButton
          │   ├── errorMessage
          │   └── successMessage
          │
          └── Methods
              ├── navigateToLoginPage()
              ├── login()
              ├── enterUsername()
              ├── enterPassword()
              ├── clickSubmitButton()
              ├── getErrorMessage()
              └── isErrorMessageDisplayed()
```

### 2. Test Execution Layer
```
Test Files (tests/e2e/login.test.ts)
│
├─→ TC001: Positive Login (@regression, @smoke, @login-feature)
├─→ TC002: Invalid Username (@regression, @smoke, @login-feature)
├─→ TC003: Invalid Password (@regression, @smoke, @login-feature)
├─→ TC004: Empty Username (@regression, @login-feature)
├─→ TC005: Empty Password (@regression, @login-feature)
├─→ TC006: Both Empty (@regression, @login-feature)
├─→ TC007: Logout (@regression, @smoke, @login-feature)
├─→ TC008: Username Input (@regression, @login-feature)
├─→ TC009: Password Security (@regression)
└─→ TC010: Submit Button (@regression, @smoke, @login-feature)
```

### 3. Parallel Execution Architecture
```
                 Playwright Config
                       │
        ┌──────────────┼──────────────┐
        │              │              │
    Workers=4     Browsers=3     Shards=4
        │              │              │
        │          ┌───┴───┐          │
        │          │       │          │
    ┌───▼── ┌─────▼─┴──┬──▼────┐     │
    │W1│W2│ │Chrome   │Firefox│Webkit│
    │ │ │ │ ├─┼─┐    ├─┼─┐    ├─┼─┐ │
    └───────┤S1 S2    │S1 S2   │S1 S2 │
            │ S3 S4   │ S3 S4  │ S3 S4│
            └────────┬┴────────┴──────┘
                     │
         12 Parallel Jobs Running
                     │
            ┌────────┼────────┐
            │        │        │
      Results1  Results2  Results3
            │        │        │
            └────────┴────────┘
                     │
           Merged Allure Report
```

### 4. Tag-Based Filtering Architecture
```
                   All Tests (10)
                        │
        ┌───────────────┼───────────────┐
        │               │               │
    @regression      @smoke         @login-feature
    (10 tests)      (5 tests)        (8 tests)
        │               │               │
    ┌───┴───┐       ┌───┴───┬────┬────┤
    │       │       │       │    │    │
   TC001  TC010   TC001   TC002 TC003 TC007 TC010
   TC002  TC009   TC002   TC003 TC004 TC008
   TC003  TC008   TC003   TC007 TC005 
   TC004  TC007   TC007   TC010 TC006
   TC005  TC006           TC001 TC010
   TC006  TC005           TC002 TC001
   TC007  TC004           TC003 TC002
   TC008  TC003           TC007 TC003
   TC009  TC002           TC010 TC007
   TC010  TC001                 TC010
```

### 5. CI/CD Parallel Execution (GitHub Actions)
```
GitHub Push/PR
      │
      ▼
Trigger Workflows
      │
  ┌───┴───────────────────────┐
  │                           │
  ▼                           ▼
Parallel Tests        Regression Filter
(12 jobs)            (Independent job)
  │                           │
  ├─ Chromium Shard 1        ├─ 10 regression tests
  ├─ Chromium Shard 2        └─ Generate report
  ├─ Chromium Shard 3
  ├─ Chromium Shard 4        Smoke Filter
  ├─ Firefox Shard 1         (Independent job)
  ├─ Firefox Shard 2         │
  ├─ Firefox Shard 3         ├─ 5 smoke tests
  ├─ Firefox Shard 4         └─ Generate report
  ├─ WebKit Shard 1
  ├─ WebKit Shard 2          Login Feature Filter
  ├─ WebKit Shard 3          (Independent job)
  └─ WebKit Shard 4          │
                             ├─ 8 login tests
      │                      └─ Generate report
      ▼
  Upload Results
      │
      ▼
  Allure Report
  Generation
      │
      ▼
  Final Report
```

### 6. Data Flow Architecture
```
            Test Data (testData.ts)
                     │
        ┌────────────┼────────────┐
        │            │            │
    Valid Cred    Invalid Data   URLs/Messages
        │            │            │
        ▼            ▼            ▼
┌──────────────────────────────────────┐
│      Test Case Execution             │
│  (login.test.ts)                     │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│   Page Object Actions                │
│   (LoginPage.ts methods)             │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│   Playwright Browser Actions         │
│   (getByRole, click, fill, etc.)     │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│   Application Under Test             │
│   (practicetestautomation.com)       │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│   Test Assertions & Validations      │
│   (expect, isVisible, etc.)          │
└──────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────┐
│   Results & Reports                  │
│   (Allure, HTML, Screenshots)        │
└──────────────────────────────────────┘
```

### 7. Locator Strategy (Accessibility First)
```
LoginPage Locators:
        │
    ┌───┴─────────────────────────────┐
    │                                 │
getByRole()                       locator()
    │                                 │
    ├─ username input          ├─ #error (error message)
    │   (role: textbox)        └─ .post-title (success msg)
    │
    ├─ password input
    │   (role: textbox)
    │
    ├─ submit button
    │   (role: button)
    │
    └─ logout button
        (role: button)

Best Practice: getBy* methods > locator() with CSS/XPath
```

### 8. Test Execution Flow (Single Test Example)
```
Test Start (TC001: Positive Login)
      │
      ▼
beforeEach Hook
  - Create LoginPage instance
  - Navigate to login page
  - Wait for page load
      │
      ▼
Test.step: Enter username
  - Call enterUsername("student")
  - Click usernameInput
  - Type "student"
      │
      ▼
Test.step: Enter password
  - Call enterPassword("Password123")
  - Click passwordInput
  - Type "Password123"
      │
      ▼
Test.step: Click submit
  - Call clickSubmitButton()
  - Click submitButton
  - Wait for navigation
      │
      ▼
Test.step: Verify URL
  - Get current URL
  - assert URL contains "/logged-in-successfully/"
      │
      ▼
Test.step: Verify message
  - Check isSuccessMessageDisplayed()
  - Assert message is visible
      │
      ▼
Test.step: Verify logout button
  - Check isLogoutButtonDisplayed()
  - Assert logout button exists
      │
      ▼
Test Pass ✓
  - Screenshot (if configured)
  - Trace recording
  - Generate Allure step info
```

### 9. Report Generation Pipeline
```
Test Execution
      │
      ├─→ Screenshots (on failure)
      │
      ├─→ Videos (on failure)
      │
      ├─→ Trace Files
      │
      ├─→ HTML Reports
      │
      └─→ Allure Results (JSON)
             │
             ▼
        Allure Generator
             │
             ▼
        Allure Report (HTML)
             │
             ├─ Test Summary
             ├─ Timeline
             ├─ Trends
             ├─ Screenshots
             ├─ Videos
             ├─ Test Steps
             └─ Failure Details
```

## File Organization

```
src/
├── pages/
│   ├── BasePage.ts (Common functionality)
│   └── LoginPage.ts (Login specific POM)
├── utils/
│   ├── testData.ts (Test data and constants)
│   └── helpers.ts (Utility functions)
└── config/
    └── (Future: API clients, DB connections)

tests/
├── e2e/
│   └── login.test.ts (10 test cases)
└── fixtures.ts (Custom fixtures)

Documentation/
├── README.md (Complete guide)
├── QUICK_START.md (Setup guide)
├── PARALLEL_EXECUTION.md (Parallel guide)
├── TAG_BASED_TESTING.md (Tag guide)
└── IMPLEMENTATION_SUMMARY.md (Summary)

Configuration/
├── playwright.config.ts (Test runner config)
├── tsconfig.json (TypeScript config)
├── package.json (Dependencies & scripts)
└── .env.example (Environment template)

CI/CD/
└── .github/workflows/playwright.yml
```

## Technology Stack

```
Playwright
├── Browser Automation
├── Cross-browser testing (Chromium, Firefox, WebKit)
├── Parallel execution
└── Built-in reporting

TypeScript
├── Type safety
├── Intellisense support
├── Compile-time error detection
└── Better maintainability

Allure Reports
├── Beautiful test reports
├── Test history
├── Failure analysis
├── Screenshots & videos
└── Trends & analytics

GitHub Actions
├── CI/CD automation
├── Parallel jobs
├── Artifact management
└── Scheduled runs
```

## Key Design Principles

1. **Page Object Model**
   - Encapsulation of page elements
   - Separation of concerns
   - Reusability of page interactions

2. **Accessibility First**
   - Using getByRole() for semantic selectors
   - Better resilience to DOM changes
   - Follows WCAG guidelines

3. **Parallel Execution**
   - Independent test cases
   - No test interdependencies
   - Configurable workers and browsers
   - CI/CD matrix strategy

4. **Tag-Based Organization**
   - Flexible test filtering
   - Run by test type
   - Run by feature area
   - Run by priority

5. **Comprehensive Reporting**
   - Screenshots on failure
   - Video recording
   - Trace files for debugging
   - Allure analytics

6. **Type Safety**
   - Full TypeScript usage
   - Typed fixtures and pages
   - Strong IDE support
   - Fewer runtime errors

---

This architecture ensures scalability, maintainability, and efficient parallel test execution.
