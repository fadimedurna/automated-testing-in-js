describe("Dropdown Page Tests", () => {
  it("should select Option 2 from the dropdown", async () => {
    await browser.url("/dropdown");

    const dropdown = await $("#dropdown");

    await dropdown.selectByVisibleText("Option 2");

    await expect(dropdown).toHaveValue("2");
  });
});
