const {test, expect} = require('@playwright/test')

test('Screenshot & Visual Comparison',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:"partialScreenshot.png"});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
    
});

//Screenshot ->store -> screenshot -> compare with stored screenshot
//  -> if there is any mismatch in pixels, it will fail the test
test.only('Visual Comparison',async ({page})=>
{
    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot("landing.png");      
});