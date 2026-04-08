# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.test.ts >> Login Feature Tests >> TC001: User should be able to login with valid credentials @regression @smoke @login-feature
- Location: tests\e2e\login.test.ts:14:7

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Press \"Enter\" to skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-container"
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - navigation
      - link "Practice Test Automation" [ref=e10] [cursor=pointer]:
        - /url: https://practicetestautomation.com/
        - img "Practice Test Automation" [ref=e11]
      - navigation [ref=e16]:
        - navigation [ref=e17]:
          - list [ref=e18]:
            - listitem [ref=e19]:
              - link "Home" [ref=e20] [cursor=pointer]:
                - /url: https://practicetestautomation.com/
            - listitem [ref=e21]:
              - link "Practice" [ref=e22] [cursor=pointer]:
                - /url: https://practicetestautomation.com/practice/
            - listitem [ref=e23]:
              - link "Courses" [ref=e24] [cursor=pointer]:
                - /url: https://practicetestautomation.com/courses/
            - listitem [ref=e25]:
              - link "Blog" [ref=e26] [cursor=pointer]:
                - /url: https://practicetestautomation.com/blog/
            - listitem [ref=e27]:
              - link "Contact" [ref=e28] [cursor=pointer]:
                - /url: https://practicetestautomation.com/contact/
    - main [ref=e29]:
      - article [ref=e32]:
        - heading "Logged In Successfully" [level=1] [ref=e34]
        - generic [ref=e35]:
          - paragraph [ref=e36]:
            - strong [ref=e37]: Congratulations student. You successfully logged in!
          - link "Log out" [ref=e41] [cursor=pointer]:
            - /url: https://practicetestautomation.com/practice-test-login/
          - paragraph
    - contentinfo:
      - generic [ref=e43]:
        - text: © Copyright 2020
        - link "Practice Test Automation." [ref=e44] [cursor=pointer]:
          - /url: https://practicetestautomation.com/
        - text: All rights reserved |
        - link "Privacy Policy" [ref=e45] [cursor=pointer]:
          - /url: https://practicetestautomation.com/privacy-policy/
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { LoginPage } from '../../src/pages/LoginPage';
  3   | import { testData, expectedMessages, urls } from '../../src/utils/testData';
  4   | 
  5   | test.describe('Login Feature Tests', () => {
  6   |   let loginPage: LoginPage;
  7   | 
  8   |   test.beforeEach(async ({ page }) => {
  9   |     loginPage = new LoginPage(page);
  10  |     await loginPage.navigateToLoginPage();
  11  |   });
  12  | 
  13  |   // Test Case 1: Positive Login with Valid Credentials
  14  |   test('TC001: User should be able to login with valid credentials @regression @smoke @login-feature', async () => {
  15  |     await test.step('Enter valid username', async () => {
  16  |       await loginPage.enterUsername(testData.validCredentials.username);
  17  |     });
  18  | 
  19  |     await test.step('Enter valid password', async () => {
  20  |       await loginPage.enterPassword(testData.validCredentials.password);
  21  |     });
  22  | 
  23  |     await test.step('Click submit button', async () => {
  24  |       await loginPage.clickSubmitButton();
  25  |     });
  26  | 
  27  |     await test.step('Verify success page URL', async () => {
  28  |       const currentUrl = await loginPage.getPageUrl();
  29  |       expect(currentUrl).toContain(expectedMessages.successUrl);
  30  |     });
  31  | 
  32  |     await test.step('Verify success message is displayed', async () => {
  33  |       const isSuccessDisplayed = await loginPage.isSuccessMessageDisplayed();
  34  |       expect(isSuccessDisplayed).toBeTruthy();
  35  |     });
  36  | 
  37  |     await test.step('Verify logout button is displayed', async () => {
  38  |       const isLogoutDisplayed = await loginPage.isLogoutButtonDisplayed();
> 39  |       expect(isLogoutDisplayed).toBeTruthy();
      |                                 ^ Error: expect(received).toBeTruthy()
  40  |     });
  41  |   });
  42  | 
  43  |   // Test Case 2: Negative Test - Invalid Username
  44  |   test('TC002: Login should fail with invalid username @regression @smoke @login-feature', async () => {
  45  |     await test.step('Enter invalid username', async () => {
  46  |       await loginPage.enterUsername(testData.invalidUsername.username);
  47  |     });
  48  | 
  49  |     await test.step('Enter valid password', async () => {
  50  |       await loginPage.enterPassword(testData.invalidUsername.password);
  51  |     });
  52  | 
  53  |     await test.step('Click submit button', async () => {
  54  |       await loginPage.clickSubmitButton();
  55  |     });
  56  | 
  57  |     await test.step('Verify error message is displayed', async () => {
  58  |       const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
  59  |       expect(isErrorDisplayed).toBeTruthy();
  60  |     });
  61  | 
  62  |     await test.step('Verify error message text', async () => {
  63  |       const errorText = await loginPage.getErrorMessage();
  64  |       expect(errorText.trim()).toBe(expectedMessages.invalidUsername);
  65  |     });
  66  |   });
  67  | 
  68  |   // Test Case 3: Negative Test - Invalid Password
  69  |   test('TC003: Login should fail with invalid password @regression @smoke @login-feature', async () => {
  70  |     await test.step('Enter valid username', async () => {
  71  |       await loginPage.enterUsername(testData.invalidPassword.username);
  72  |     });
  73  | 
  74  |     await test.step('Enter invalid password', async () => {
  75  |       await loginPage.enterPassword(testData.invalidPassword.password);
  76  |     });
  77  | 
  78  |     await test.step('Click submit button', async () => {
  79  |       await loginPage.clickSubmitButton();
  80  |     });
  81  | 
  82  |     await test.step('Verify error message is displayed', async () => {
  83  |       const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
  84  |       expect(isErrorDisplayed).toBeTruthy();
  85  |     });
  86  | 
  87  |     await test.step('Verify error message text', async () => {
  88  |       const errorText = await loginPage.getErrorMessage();
  89  |       expect(errorText.trim()).toBe(expectedMessages.invalidPassword);
  90  |     });
  91  |   });
  92  | 
  93  |   // Test Case 4: Empty Username Field
  94  |   test('TC004: Login should fail when username field is empty @regression @login-feature', async () => {
  95  |     await test.step('Leave username field empty', async () => {
  96  |       await loginPage.clearUsername();
  97  |     });
  98  | 
  99  |     await test.step('Enter valid password', async () => {
  100 |       await loginPage.enterPassword(testData.emptyPassword.password);
  101 |     });
  102 | 
  103 |     await test.step('Click submit button', async () => {
  104 |       await loginPage.clickSubmitButton();
  105 |     });
  106 | 
  107 |     await test.step('Verify username input is empty', async () => {
  108 |       const isEmpty = await loginPage.isUsernameInputEmpty();
  109 |       expect(isEmpty).toBeTruthy();
  110 |     });
  111 | 
  112 |     await test.step('Verify page remains on login page', async () => {
  113 |       const currentUrl = await loginPage.getPageUrl();
  114 |       expect(currentUrl).toContain('/practice-test-login/');
  115 |     });
  116 |   });
  117 | 
  118 |   // Test Case 5: Empty Password Field
  119 |   test('TC005: Login should fail when password field is empty @regression @login-feature', async () => {
  120 |     await test.step('Enter valid username', async () => {
  121 |       await loginPage.enterUsername(testData.emptyPassword.username);
  122 |     });
  123 | 
  124 |     await test.step('Leave password field empty', async () => {
  125 |       await loginPage.clearPassword();
  126 |     });
  127 | 
  128 |     await test.step('Click submit button', async () => {
  129 |       await loginPage.clickSubmitButton();
  130 |     });
  131 | 
  132 |     await test.step('Verify password input is empty', async () => {
  133 |       const isEmpty = await loginPage.isPasswordInputEmpty();
  134 |       expect(isEmpty).toBeTruthy();
  135 |     });
  136 | 
  137 |     await test.step('Verify page remains on login page', async () => {
  138 |       const currentUrl = await loginPage.getPageUrl();
  139 |       expect(currentUrl).toContain('/practice-test-login/');
```