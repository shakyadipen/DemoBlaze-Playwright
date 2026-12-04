class LoginPage {
    constructor(page) {
        
        this.page = page;
        this.loginLink = this.page.locator("#login2");
        this.usernameInput = this.page.locator("#loginusername");
        this.passwordInput = this.page.locator("#loginpassword");
        this.loginButton = this.page.getByRole('button', { name: 'Log in' });
        this.loginVerify = this.page.locator("#logout2");

    }
    async gotoLoginPage() {
        await this.page.goto("https://www.demoblaze.com/");
    }
    async loginWithCredentials(username, password) {
        await this.loginLink.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }
    async isLogoutVisible() {

        return await this.loginVerify.isVisible();
    }
    async loginverify(){
        await this.loginVerify.waitFor({ state: 'visible'});
    }
}

export default LoginPage;