const {test, expect} = require('@playwright/test')

test('Navigate from One Page to Other',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://google.com");
    await page.goBack();
    await page.goForward();
    
});

test('Visible and Hidden Text',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden(); 
 
});
test('Dialog Popup Handling',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog', dialog=>dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").click(); 
});
test.only('Frames Handling',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framesPage = page.frameLocator("#courses-iframe");
     await framesPage.locator("li a[href*='lifetime-access']:visible").click();
     const textCheck= await framesPage.locator(".text h2").textContent();
     console.log(textCheck.split(" ")[1]);
});