# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.test.ts >> Login Feature Tests >> TC007: User should be able to logout after successful login @regression @smoke @login-feature
- Location: tests\e2e\login.test.ts:168:7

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
  140 |     });
  141 |   });
  142 | 
  143 |   // Test Case 6: Both Username and Password Empty
  144 |   test('TC006: Login should fail when both fields are empty @regression @login-feature', async () => {
  145 |     await test.step('Leave both username and password fields empty', async () => {
  146 |       await loginPage.clearUsername();
  147 |       await loginPage.clearPassword();
  148 |     });
  149 | 
  150 |     await test.step('Click submit button', async () => {
  151 |       await loginPage.clickSubmitButton();
  152 |     });
  153 | 
  154 |     await test.step('Verify both inputs are empty', async () => {
  155 |       const usernameEmpty = await loginPage.isUsernameInputEmpty();
  156 |       const passwordEmpty = await loginPage.isPasswordInputEmpty();
  157 |       expect(usernameEmpty).toBeTruthy();
  158 |       expect(passwordEmpty).toBeTruthy();
  159 |     });
  160 | 
  161 |     await test.step('Verify page remains on login page', async () => {
  162 |       const currentUrl = await loginPage.getPageUrl();
  163 |       expect(currentUrl).toContain('/practice-test-login/');
  164 |     });
  165 |   });
  166 | 
  167 |   // Test Case 7: Logout Functionality
  168 |   test('TC007: User should be able to logout after successful login @regression @smoke @login-feature', async () => {
  169 |     await test.step('Login with valid credentials', async () => {
  170 |       await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
  171 |     });
  172 | 
  173 |     await test.step('Verify logout button is present', async () => {
  174 |       const isLogoutDisplayed = await loginPage.isLogoutButtonDisplayed();
> 175 |       expect(isLogoutDisplayed).toBeTruthy();
      |                                 ^ Error: expect(received).toBeTruthy()
  176 |     });
  177 | 
  178 |     await test.step('Click logout button', async () => {
  179 |       await loginPage.clickLogoutButton();
  180 |     });
  181 | 
  182 |     await test.step('Verify page returns to login page', async () => {
  183 |       const currentUrl = await loginPage.getPageUrl();
  184 |       expect(currentUrl).toContain('/practice-test-login/');
  185 |     });
  186 |   });
  187 | 
  188 |   // Test Case 8: Username Field Accepts Input
  189 |   test('TC008: Username field should accept and display typed input @regression @login-feature', async () => {
  190 |     const testUsername = 'testuser123';
  191 | 
  192 |     await test.step('Enter username', async () => {
  193 |       await loginPage.enterUsername(testUsername);
  194 |     });
  195 | 
  196 |     await test.step('Verify username is entered correctly', async () => {
  197 |       const usernameValue = await loginPage.usernameInput.inputValue();
  198 |       expect(usernameValue).toBe(testUsername);
  199 |     });
  200 |   });
  201 | 
  202 |   // Test Case 9: Password Field Is Secure
  203 |   test('TC009: Password field should be of type password for security @regression', async () => {
  204 |     const testPassword = 'Password123';
  205 | 
  206 |     await test.step('Enter password in password field', async () => {
  207 |       await loginPage.enterPassword(testPassword);
  208 |     });
  209 | 
  210 |     await test.step('Verify password field type is password', async () => {
  211 |       const fieldType = await loginPage.passwordInput.getAttribute('type');
  212 |       expect(fieldType).toBe('password');
  213 |     });
  214 |   });
  215 | 
  216 |   // Test Case 10: Verify Submit Button Is Enabled
  217 |   test('TC010: Submit button should be clickable and functional @regression @smoke @login-feature', async () => {
  218 |     await test.step('Verify submit button is visible', async () => {
  219 |       const isVisible = await loginPage.submitButton.isVisible();
  220 |       expect(isVisible).toBeTruthy();
  221 |     });
  222 | 
  223 |     await test.step('Verify submit button is enabled', async () => {
  224 |       const isEnabled = await loginPage.submitButton.isEnabled();
  225 |       expect(isEnabled).toBeTruthy();
  226 |     });
  227 | 
  228 |     await test.step('Verify submit button text', async () => {
  229 |       const buttonText = await loginPage.submitButton.textContent();
  230 |       expect(buttonText?.trim().toLowerCase()).toContain('submit');
  231 |     });
  232 |   });
  233 | });
  234 | 
```