export class newpavanlogin {

constructor(page){
this.page=page;
this.loginlink="#login2"
this.usernameInput="#loginusername"
this.userpasswordInput="#loginpassword"
this.userButton= '//button[@onclick="logIn()"]'

}

async gotoLoginpage(){

await this.page.goto('https://demoblaze.com/index.html')

}

async login(username, password){
await this.page.locator(this.loginlink).click();
await this.page.locator(this.usernameInput).fill(username);
await this.page.locator(this.userpasswordInput).fill(password)



}

}