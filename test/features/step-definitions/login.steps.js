const { Given, When, Then } = require("@wdio/cucumber-framework");

const LoginPage = require("../../pageobjects/login.page.js");

Given("the user is on the login page", async () => {
  await LoginPage.openLoginPage();
});

When(
  "the user logs in with username {string} and password {string}",
  async (username, password) => {
    await LoginPage.login(username, password);
  },
);

Then("the user should see {string}", async (expectedMessage) => {
  await expect(LoginPage.flashMessage).toHaveText(
    expect.stringContaining(expectedMessage),
  );
});
