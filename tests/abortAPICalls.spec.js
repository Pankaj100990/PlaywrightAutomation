const {test, expect} = require('@playwright/test')

test.only('Abort Browser Context Playwright test',async ({browser})=>
{
    const context = await browser.newContext();
    const page= await context.newPage();
   // page.route('**/*.{jpg,png,jpeg}', route=>route.abort());
    const userName= page.locator('#username');
    const signIn= page.locator('#signInBtn');
    const cardTitles=page.locator('.card-title a');
    page.on('request', request=>  console.log(request.url()));
    page.on('response', response=>  console.log(response.url(), response.status()));
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log( await page.title());
    //css
    await userName.fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //type-fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles= await cardTitles.allTextContents();

    console.log(allTitles);



});
test('Page Playwright test',async ({page})=>
{
    await page.goto("https://google.com/");
    //get title - assertion
    console.log( await page.title());
    await expect(page).toHaveTitle("Google");

});