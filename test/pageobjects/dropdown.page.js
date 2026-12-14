const Page = require("./page.js");

class DropdownPage extends Page {
  get dropdown() {
    return $("#dropdown");
  }

  async openDropdownPage() {
    await this.open("/dropdown");
  }

  async selectOption(value) {
    await this.dropdown.selectByAttribute("value", value);
  }

  async getSelectedOption() {
    return this.dropdown.getValue();
  }
}

module.exports = new DropdownPage();
