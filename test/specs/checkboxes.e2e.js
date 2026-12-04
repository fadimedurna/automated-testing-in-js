describe("Checkbox Page Tests", () => {
  it("should select the first checkbox", async () => {
    await browser.url("/checkboxes");

    const firstCheckbox = await $('input[type="checkbox"]:first-of-type');

    await firstCheckbox.click();

    const isSelected = await firstCheckbox.isSelected();

    await expect(isSelected).toBe(true);
  });

  it("should deselect the second checkbox", async () => {
    await browser.url("/checkboxes");

    const secondCheckbox = await $('(//input[@type="checkbox"])[2]');

    await secondCheckbox.click();

    const isSelected = await secondCheckbox.isSelected();

    await expect(isSelected).toBe(false);
  });
});
