import {test, expect} from '@playwright/test';
import {customTest} from '../utils_ts/test-base';
import { POManager } from'../pageobjects_ts/POManager';
//Json->string->js object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

customTest('End to End Script Custom Fixture',async ({page,testDataForOrder})=>
{
    //js file-Login js, Dashboard Page
    const poManager=new POManager(page);
    const products= page.locator(".card-body");
    const loginPage=poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password)
   const dashboardPage=poManager.getDashboardPage();
   await dashboardPage.searchProductAddCart(testDataForOrder.productName);
   await dashboardPage.navigateToCart();

    const cartPage=poManager.getCartPage();
   await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
   await cartPage.Checkout();

    const orderReviewPage=poManager.getOrdersReviewPage();
   await orderReviewPage.searchCountryAndSelect("ind","India");
   let orderId:any;
   orderId= await orderReviewPage.SubmitAndGetOrderId();
   console.log(orderId);

   await dashboardPage.navigateToOrders();
     const orderHistoryPage=poManager.getOrdersHistoryPage();
   await orderHistoryPage.searchOrdersAndSelect(orderId);
   expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy;

});