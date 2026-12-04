
class LogoutPage{
    constructor(page){
        this.page=page;
        //this.logoutLink="#logout2";
        this.logoutLink=this.page.locator("#logout2");
       
//        this.logoutVerify="#login2";
        this.logoutVerify=this.page.locator("#login2");

    }
    async gotoLogoutLink(){
        //await this.page.click(this.logoutLink);
        await this.logoutLink.waitFor({state:'visible',timeout:5000});
        await this.logoutLink.click();
    }
    async isLogoutVisible(){
        return await this.logoutLink.isVisible();
        //return await this.page.isVisible(this.logoutLink);
    }
    async isLoginVisible(){
        return await this.logoutVerify.isVisible();
    
    }
}
export default LogoutPage;
