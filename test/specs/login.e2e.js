const LoginPage = require("../pageobjects/login.page.js");

describe("Login functionality", () => {
  it("should login with valid credentials", async () => {
    await LoginPage.openLoginPage();
    await LoginPage.login("tomsmith", "SuperSecretPassword!");

    await expect(LoginPage.flashMessage).toHaveText(
      expect.stringContaining("You logged into a secure area!"),
    );
  });

  it("should show an error with invalid credentials", async () => {
    await LoginPage.openLoginPage();
    await LoginPage.login("invalidUser", "invalidPassword");

    await expect(LoginPage.flashMessage).toHaveText(
      expect.stringContaining("Your username is invalid!"),
    );
  });
});
