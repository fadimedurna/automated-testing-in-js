const { Given, When, Then } = require("@wdio/cucumber-framework");

const DropdownPage = require("../../pageobjects/dropdown.page.js");

Given("the user is on the dropdown page", async () => {
  await DropdownPage.openDropdownPage();
});

When("the user selects Option 2", async () => {
  await DropdownPage.selectOption("2");
});

Then("Option 2 should be selected", async () => {
  expect(await DropdownPage.getSelectedOption()).toBe("2");
});
