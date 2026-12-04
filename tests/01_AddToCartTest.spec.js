//import {expect } from '@playwright/test';
import test from '../Utils/Fixtures.js';
import { userData } from '../Utils/TestData.js';
import * as allure from 'allure-js-commons';

test.beforeEach(async ({ page, loginPage }) => {
  // const login= new LoginPage(page);
  await loginPage.gotoLoginPage();
  //await login.gotoLoginPage();
  test.info("Navigated to login page");

});
test.afterEach(async ({ page }) => {
  await page.close();
});
test('#BZD-Test Complete user flow-Login-AddToCart-Logout', async ({ page, loginPage, homePage, cartPage, logoutPage }) => {
  await allure.epic('E-Commerce Storefront');
  await allure.feature('Checkout & Order Management');
  await allure.story('Registered user completes product purchase');
  await allure.severity('critical');
  await allure.owner('Dipendra');
  await allure.tag('smoke');

  await test.step('Login to the application', async () => {
    await loginPage.loginWithCredentials(userData.validUser.username, userData.validUser.password);

  });

  await test.step('Add product to cart and complete purchase', async () => {
    await loginPage.loginverify();

    await homePage.clickItem(userData.productDetails.productName);

    await homePage.clickAddToCart();
    await homePage.acceptDialog();
    await homePage.gotoCart();
    await cartPage.clickPlaceOrder();
    await cartPage.fillPage();
    await cartPage.verifyPurchaseSuccess();
    await cartPage.clickOnOk();
  });
  await test.step('Logout from the application', async () => {
    if (await cartPage.verifyCloseButtonVisible()) {
      await cartPage.closePurchaseDialog();
    } else {
      console.log("Close button is not visible");
      await logoutPage.gotoLogoutLink();

    }
    await logoutPage.gotoLogoutLink();

  });
});
