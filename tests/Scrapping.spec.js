import { test, expect } from "@playwright/test";

test("Web Scrapping Mercado Libre", async ({ page }) => {
  /* Inicio */
  await page.goto("https://www.mercadolibre.com/");

  await page.click("a#MX");
  /* Busqueda */
  await page.fill("input#cb1-edit", "Playstation 5");

  await page.click("button.nav-search-btn");
  /* Filtros */
  await page.click("//span[@class='ui-search-filter-name'][text()='Nuevo']");

  await page.click("//span[@class='ui-search-filter-name'][text()='Gratis']");

  await page.click("//span[@class='ui-search-filter-name'][text()='Local']");
  //Cerrando pop
  await page.pause();
  
  await page.click("//span[contains(text(),'Más tarde')]");

  await page.getByRole("button", { name: "Más relevantes" }).click();

  await page.click(
    "//span[@class='andes-list__item-primary'][text()='Mayor precio']"
  );

  /* Extraemos links */
  await page.waitForSelector(
    "div.ui-search-result__wrapper a.poly-component__title"
  );
  const productos = page.locator(
    "div.ui-search-result__wrapper a.poly-component__title"
  );

  const enlaces = [];
  const count = await productos.count();

  for (let i = 0; i < count; i++) {
    enlaces.push(await productos.nth(i).getAttribute("href"));
  }

  /* Extrae data de cada producto */
  const items = [];
  for (let i = 0; i < 5; i++) {
    await page.goto(enlaces[i]);
    await page.waitForSelector(
      "//div[contains(@class,'ui-pdp-header__title')]"
    );
    await page.screenshot({ path: `screenshots/webScrap/producto-${i}.png` });

    const data = await page.evaluate(() => {
      const temp = { name: "", price: "", url: "" };
      temp.name =
        document.querySelector("h1")?.innerText || "No se encontró nombre";
      temp.price =
        document.querySelector(
          "div.ui-pdp-price__second-line span.andes-money-amount__fraction"
        )?.innerText || "Este producto no esta disponible";
      return temp;
    });

    items.push(data);
  }

  console.log(items);
});
