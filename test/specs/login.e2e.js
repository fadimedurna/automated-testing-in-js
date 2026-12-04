describe("Login Page Tests", () => {
  it("should login with valid credentials", async () => {
    await browser.url("/login");

    await $("#username").setValue("tomsmith");

    await $("#password").setValue("SuperSecretPassword!");

    //Finding button with CSS selector
    await $('button[type="submit"]').click();

    //FAILED TEST EXAMPLE 1: This test is expected to fail because the URL does not contain "/this-page-does-not-exist"
    /* await expect(browser).toHaveUrl(
      expect.stringContaining("/this-page-does-not-exist")
    ); */
    await expect(browser).toHaveUrl(expect.stringContaining("/secure"));

    //FAILED TEST EXAMPLE 2: This test is expected to fail because the flash message does not contain the expected text
    await expect($("#flash")).toHaveText("THIS SHOULD FAIL");
    /* await expect($("#flash")).toHaveText(
      expect.stringContaining("You logged into a secure area!"),
    ); */
  });

  it("should display an error with invalid credentials", async () => {
    await browser.url("/login");

    await $("#username").setValue("wrong-user");

    await $("#password").setValue("wrong-password");

    //Finding button with XPath selector
    await $('//button[@type="submit"]').click();

    await expect($("#flash")).toHaveText(
      expect.stringContaining("Your username is invalid!"),
    );
  });
});
