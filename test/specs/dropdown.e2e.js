const DropdownPage = require("../pageobjects/dropdown.page.js");

describe("Dropdown functionality", () => {
  it("should select Option 2", async () => {
    await DropdownPage.openDropdownPage();
    await DropdownPage.selectOption("2");

    expect(await DropdownPage.getSelectedOption()).toBe("2");
  });
});
