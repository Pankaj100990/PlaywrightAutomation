const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginPractise/');
  console.log('title:', await page.title());
  console.log('username selector exists:', await page.locator('#username').count());
  console.log('password selector exists:', await page.locator('#password').count());
  console.log('checkbox selector exists:', await page.locator('#terms').count());
  console.log('login button selector exists:', await page.locator('#signInBtn').count());
  await browser.close();
})();
