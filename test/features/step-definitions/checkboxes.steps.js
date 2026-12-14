const { Given, When, Then } = require("@wdio/cucumber-framework");

const CheckboxesPage = require("../../pageobjects/checkboxes.page.js");

Given("the user is on the checkboxes page", async () => {
  await CheckboxesPage.openCheckboxesPage();
});

When("the user selects the first checkbox", async () => {
  await CheckboxesPage.selectCheckbox(0);
});

Then("the first checkbox should be selected", async () => {
  expect(await CheckboxesPage.checkboxes[0].isSelected()).toBe(true);
});

When("the user deselects the second checkbox", async () => {
  await CheckboxesPage.deselectCheckbox(1);
});

Then("the second checkbox should not be selected", async () => {
  expect(await CheckboxesPage.checkboxes[1].isSelected()).toBe(false);
});
