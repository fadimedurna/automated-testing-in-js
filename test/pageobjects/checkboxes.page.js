const Page = require("./page.js");

class CheckboxesPage extends Page {
  get checkboxes() {
    return $$('input[type="checkbox"]');
  }

  async openCheckboxesPage() {
    await this.open("/checkboxes");
  }

  async selectCheckbox(index) {
    const checkbox = this.checkboxes[index];

    if (!(await checkbox.isSelected())) {
      await checkbox.click();
    }
  }

  async deselectCheckbox(index) {
    const checkbox = this.checkboxes[index];

    if (await checkbox.isSelected()) {
      await checkbox.click();
    }
  }
}

module.exports = new CheckboxesPage();
