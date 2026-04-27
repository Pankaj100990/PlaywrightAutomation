const { When, Then, Given } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
  const products = this.page.locator(".card-body");
  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
});

When('Add {string} to the cart', async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();

});


Then('Verify {string} is displayed in the cart', async function (productName) {
  const cartPage = this.poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(productName);
  await cartPage.Checkout();
});

When('Enter valid details and Place the order', async function () {
  const orderReviewPage = this.poManager.getOrdersReviewPage();
  await orderReviewPage.searchCountryAndSelect("ind", "India");
  this.orderId = await orderReviewPage.SubmitAndGetOrderId();
  console.log(this.orderId);

});

Then('Verify the order is present in the OrderHistory', async function () {
  await this.dashboardPage.navigateToOrders();
  const orderHistoryPage = this.poManager.getOrdersHistoryPage();
  await orderHistoryPage.searchOrdersAndSelect(this.orderId);
  expect(this.orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();
});


Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
  const userName = this.page.locator('#username');
  const signIn = this.page.locator('#signInBtn');
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  //css
  await userName.fill(username);
  await this.page.locator("[type='password']").fill(password);
  await signIn.click();
});

Then('Verify Error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});