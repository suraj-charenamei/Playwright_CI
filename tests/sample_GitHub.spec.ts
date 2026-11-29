//launch and login to leafaps website and get tile nd URL of the page

import { test } from "@playwright/test";
test("learn CSS selectors", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");

  await page.locator("#username").fill("democsr2");
  await page.locator('input[name="PASSWORD"]').fill("crmsfa");
  await page.locator(".decorativeSubmit").click();
  await page.locator("text=CRM/SFA").click();

  //title of home page
  let pageTile = await page.title();
  console.log(pageTile); //My Home | opentaps CRM

  //url of home page
  let pageURL = page.url();
  console.log(pageURL);
});


