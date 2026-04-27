const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');        
const loginPayload = {userEmail:"anshika@gmail.com", userPassword:"Iamking@000"};
const orderPayload = {orders:[{country:"India",productOrderedId:"696886c0c941646b7a9a3b53"}]};
const fakePayloadOrders = {data:[], message: "No Orders"};
let response;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);
}); 

//Create order is success
test('Intercept API Call',async ({page})=>
{   
    await page.addInitScript(Value=> 
    {
        window.localStorage.setItem("token",Value);
    },response.token);
await page.goto("https://rahulshettyacademy.com/client");
await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route=>{
        const response = await page.request.fetch(route.request());
        let body = JSON.stringify(fakePayloadOrders);
        route.fulfill({
            response,
            body,
        });
        //intercepting the API call and sending the fake response to the client
        //intercepting response-API Response->{playwright fakerespone}->browser->
        //render data on front end
    });
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
    
});