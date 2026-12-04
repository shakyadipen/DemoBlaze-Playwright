import { test as fixture } from "@playwright/test";
import LoginPage from "../Pages/LoginPage.js";
import HomePage from "../Pages/HomePage.js";
import CartPage from "../Pages/CartPage.js";
import LogoutPage from "../Pages/LogoutPage.js";
const test=fixture.extend({
    loginPage: async ({ page },use)=>{
        await use(new LoginPage(page));
    },
    homePage: async ({ page },use)=>{
        await use(new HomePage(page));
    },
    cartPage: async ({ page },use)=>{
        await use(new CartPage(page));
    },
    logoutPage: async ({ page },use)=>{
        await use(new LogoutPage(page));
    }
});
export default test;