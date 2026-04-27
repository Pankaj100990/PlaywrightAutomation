const {test, expect} = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
//Json->string->js object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

for(const data of dataset)
{
test(`End to End Script for ${data.productName}`,async ({page})=>
{
    //js file-Login js, Dashboard Page
    const poManager=new POManager(page);
    const products= page.locator(".card-body");
    const loginPage=poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(dataset.username,dataset.password)
   const dashboardPage=poManager.getDashboardPage();
   await dashboardPage.searchProductAddCart(dataset.productName);
   await dashboardPage.navigateToCart();

    const cartPage=poManager.getCartPage();
   await cartPage.VerifyProductIsDisplayed(dataset.productName);
   await cartPage.Checkout();

    const orderReviewPage=poManager.getOrdersReviewPage();
   await orderReviewPage.searchCountryAndSelect("ind","India");
   const orderId= await orderReviewPage.SubmitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
     const orderHistoryPage=poManager.getOrdersHistoryPage();
   await orderHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy;

});
}