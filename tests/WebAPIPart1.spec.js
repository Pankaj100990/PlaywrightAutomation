const {test, expect, request} = require('@playwright/test');
const loginPayload = {userEmail:"anshika@gmail.com", userPassword:"Iamking@000"};
let token;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
        data: loginPayload
    });//200,201
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

}); 

test('@API Call',async ({page})=>
{   
    await page.addInitScript(Value=> 
    {
        window.localStorage.setItem("token",Value);
    },token);
    const email="";
    const productName="ZARA COAT 4";
    await page.goto("https://rahulshettyacademy.com/client");
    const products= page.locator(".card-body");
    const titles= await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count= await products.count();
    for(let i=0;i<count;i++)
    {
        if( await products.nth(i).locator("b").textContent()===productName)
        {
            await products.nth(i).locator("text= Add to Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool= await page.locator("h3:has-text('"+productName+"')").isVisible();       
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100}); 
  
    const dropdown= page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount= await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;i++)
    {
        const text= await dropdown.locator("button").nth(i).textContent();
        if(text===" India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }       
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows= page.locator("tbody tr");
     for(let i=0;i< await rows.count();i++)
     {
        const rowOrderId= await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
     }       
        const orderIdDetails= await page.locator(".col-text").textContent();    
        expect(orderId.includes(orderIdDetails)).toBeTruthy();   
});