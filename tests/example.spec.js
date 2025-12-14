// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('prueba Login', async ({ page }) => {
  await page.video();
  await page.goto("https://the-internet.herokuapp.com/login");
  await page.fill('//input[@id="username"]',"tomsmith");
  await page.fill("input#password", "supersecretpassword!");

  await page.click("//button[@type='submit']");
  await test.setTimeout(120_0000);

  await page.getByText("Secure Area").isVisible;
  await page.screenshot({ path: "/screenshots/Login1.png" });
  page.close();
});