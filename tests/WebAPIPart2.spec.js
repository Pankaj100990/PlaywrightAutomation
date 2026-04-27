const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');        
const loginPayload = {userEmail:"anshika@gmail.com", userPassword:"Iamking@000"};
const orderPayload = {orders:[{country:"India",productOrderedId:"696886c0c941646b7a9a3b53"}]};
let response;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);
}); 

//Create order is success
test('@API Place the order',async ({page})=>
{   
    await page.addInitScript(Value=> 
    {
        window.localStorage.setItem("token",Value);
    },response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows= page.locator("tbody tr");
     for(let i=0;i< await rows.count();i++)
     {
        const rowOrderId= await rows.nth(i).locator("th").textContent();
        if(response.orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
     }       
        const orderIdDetails= await page.locator(".col-text").textContent();    
        expect(response.orderId.includes(orderIdDetails)).toBeTruthy();   
});