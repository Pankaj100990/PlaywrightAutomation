const { POManager } = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');
const { Before,After,BeforeStep,AfterStep,Status } = require('@cucumber/cucumber');

Before(async function () {
     const browser = await playwright.chromium.launch({ headless: false});
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.browser = browser;
  this.poManager = new POManager(this.page);
});

BeforeStep(async function () {
    console.log("Before Step Hook");
});
AfterStep(async function ({ result }) {
    if(result.status === Status.FAILED){
       await this.page.screenshot({path: 'screenshot1.png', fullPage: true});
    }
});
After(async function () {
 console.log("Closing the browser To Exit");
 await this.browser.close();
});