export class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginLink = 'button[type="submit"]';
        this.userNameInput = 'input[name="username"]';
        this.passwordInput = 'input[name="password"]';
        this.url = 'https://opensource-demo.orangehrmlive.com/';
    }

    async gotoLoginPage() {
        await this.page.goto(this.url);
    }

    async login(username, password) {
        await this.page.locator(this.userNameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginLink).click();
    }
}

