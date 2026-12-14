const CheckboxesPage = require("../pageobjects/checkboxes.page.js");

describe("Checkbox functionality", () => {
  it("should select the first checkbox", async () => {
    await CheckboxesPage.openCheckboxesPage();
    await CheckboxesPage.selectCheckbox(0);

    expect(await CheckboxesPage.checkboxes[0].isSelected()).toBe(true);
  });

  it("should deselect the second checkbox", async () => {
    await CheckboxesPage.openCheckboxesPage();
    await CheckboxesPage.deselectCheckbox(1);

    expect(await CheckboxesPage.checkboxes[1].isSelected()).toBe(false);
  });
});
