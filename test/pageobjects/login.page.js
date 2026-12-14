const Page = require("./page.js");

class LoginPage extends Page {
  get usernameInput() {
    return $("#username");
  }

  get passwordInput() {
    return $("#password");
  }

  get loginButton() {
    return $('button[type="submit"]');
  }

  get flashMessage() {
    return $("#flash");
  }

  async openLoginPage() {
    await this.open("/login");
  }

  async login(username, password) {
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }
}

module.exports = new LoginPage();
