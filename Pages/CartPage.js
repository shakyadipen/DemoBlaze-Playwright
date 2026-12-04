//import {Page} from "@playwright/
import { expect } from "@playwright/test";
class CartPage{
        constructor(page){
            this.page=page;
           // this.placeOrder="//button[normalize-space()='Place Order']";
            this.placeOrder=this.page.getByRole('button', { name: 'Place Order' });
            this.name="//input[@id='name']";
            this.country="//input[@id='country']";
            this.city="//input[@id='city']";
            this.creditCard="//input[@id='card']";
            this.month="//input[@id='month']";
            this.year="//input[@id='year']";
            
            //this.purchaseButton="//button[normalize-space()='Purchase']";
            this.purchaseButton=this.page.getByRole('button', { name: 'Purchase' });
            //this.verifyPurchase="//h2[normalize-space()='Thank you for your purchase!']";
            this.verifyPurchase=this.page.getByRole('heading', { name: 'Thank you for your purchase!' });
            //this.clickOk=this.page.getByRole("//button[normalize-space()='OK']";
            this.clickOk=this.page.getByRole('button', { name: 'OK' });
            this.closePurchaseDialogButton=this.page.getByRole('button', { name: 'Close' });
           
        }
        async verifyPlaceOrder(){
            return await this.page.isVisible(this.placeOrder);
            //return await this.page.isVisible(this.placeOrder);
        }
        async clickPlaceOrder(){
            await this.placeOrder.click();
        //await this.page.click(this.placeOrder);
            
        }
        async fillPage(){
            await this.page.fill(this.name,"Test");
            await this.page.fill(this.country,"USA");
            await this.page.fill(this.city,"kathmandu");
            await this.page.fill(this.creditCard,"1234567890");
            await this.page.fill(this.month,"12");
            await this.page.fill(this.year,"2024");
            await this.purchaseButton.click();
            
        }
        async verifyPurchaseSuccess(){
            return await this.verifyPurchase.isVisible();
        }
        async clickOnOk(){
            await this.clickOk.click();
        }

        async verifyCloseButtonVisible(){
            return await this.closePurchaseDialogButton.first().isVisible();
        }
        // if(this.closePurchaseDialogButton.isVisible()){
        //     await this.closePurchaseDialogButton.click();
        // }else{
        //     console.log("Close button is not visible");
        // }
        async closePurchaseDialog(){
        //    await expect(await this.closePurchaseDialogButton).toBeVisible();
            await this.closePurchaseDialogButton.first().click();
        }
    }
export default CartPage;
