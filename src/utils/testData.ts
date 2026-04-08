/**
 * Test data for login tests
 */
export const testData = {
  validCredentials: {
    username: 'student',
    password: 'Password123',
  },
  invalidUsername: {
    username: 'incorrectUser',
    password: 'Password123',
  },
  invalidPassword: {
    username: 'student',
    password: 'incorrectPassword',
  },
  emptyUsername: {
    username: '',
    password: 'Password123',
  },
  emptyPassword: {
    username: 'student',
    password: '',
  },
  bothEmpty: {
    username: '',
    password: '',
  },
  caseInsensitiveUsername: {
    username: 'Student',
    password: 'Password123',
  },
  usernameWithSpaces: {
    username: '  student  ',
    password: 'Password123',
  },
};

export const expectedMessages = {
  invalidUsername: 'Your username is invalid!',
  invalidPassword: 'Your password is invalid!',
  successUrl: '/logged-in-successfully/',
  successTexts: ['Congratulations', 'successfully logged in'],
};

export const urls = {
  loginPage: 'https://practicetestautomation.com/practice-test-login/',
  successPage: 'https://practicetestautomation.com/logged-in-successfully/',
};
