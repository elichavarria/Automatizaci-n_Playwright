import { test, expect } from '@playwright/test';

test("Prueba Login", async ({ page }) => {
  await page.video();
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.fill('//input[@id="username"]', "tomsmith");

  await page.fill("input#password", "SuperSecretPassword!");

  await page.click("//button[@type='submit']");
  await test.setTimeout(120_0000);

  await page.getByText("Secure Area").isVisible;
  await page.screenshot({ path: "/screenshots/Login1.png" });
  page.close();
});