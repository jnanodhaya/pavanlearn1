export class lilly {

constructor(page){

this.page=page;
this.usernameInput='input[name="username"]';
this.usernamePassword='input[name="password"]';
this.submitButton='button[type="submit"]';

}

async gotoLoginPage(){
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
}

async login(username,password){
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.usernamePassword).fill(password);
}

async userButton(Button){
    await this.page.locator(this.submitButton).click();
}

}