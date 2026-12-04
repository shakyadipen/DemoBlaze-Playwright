import { expect } from '@playwright/test';
import test from '../Utils/Fixtures.js';


test.beforeEach(async ({ page,loginPage }) => {
 
   
    await loginPage.gotoLoginPage();

});
test.afterEach(async ({ page }) => {
await page.close();
});
test('Login With Valid Credentials', async ({ loginPage }) => {
   
    await loginPage.loginWithCredentials("rest123", "Test@123");
    await loginPage.loginverify();
  


 
});