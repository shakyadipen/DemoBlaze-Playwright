class HomePage {
    constructor(page) {
        this.page = page;
        this.cardList = this.page.locator(".card-block");
        this.addToCartButton = this.page.getByRole('link', { name: 'Add to cart' });
        this.cartLink = this.page.getByRole('link', { name: 'Cart' , exact: true });
    }
    async clickItem(inputPhoneName) {
        const listItems = await this.cardList.all();         
        for (const items of listItems) {
            const phoneTitle = await items.locator(".card-title");
            const phoneName = await phoneTitle.textContent();
            console.log("The phone names are", phoneName);
            if (phoneName.includes(inputPhoneName)) {
                await phoneTitle.click();
                break;
            }
        }
    }
    async clickAddToCart() {
      
        await this.addToCartButton.waitFor({ state: 'visible' });
        await this.addToCartButton.click();
    }
    async acceptDialog() {
        this.page.on('dialog', async dialog => {

            await expect(dialog.message()).toContain('Product added.');
            await dialog.accept("Shakya");//close by using ok button
           
        });
    }
    async gotoCart() {
        await this.cartLink.waitFor({ state: 'visible'});
        await this.cartLink.click();
    }

}
export default HomePage;

