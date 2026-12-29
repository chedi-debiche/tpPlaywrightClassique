import { Page } from "@playwright/test";

export class loginPom {
    readonly page : Page

   
    constructor(P:Page){
        this.page = P;

    }

    //definir les locators 
    element = {
        userName : () => this.page.getByRole('textbox', { name: 'Username' }),
        password : () => this.page.getByRole('textbox', { name: 'Password' }),
        loginbtn:()=>this.page.getByRole('button', { name: 'Login' }),
        invalidMsg:()=>this.page.getByText('Invalid credentials'),
        logOutBtn:()=>this.page.getByRole('menuitem', { name: 'Logout' }),
        userNameDashboard:()=>this.page.getByRole('banner').getByRole('img', { name: 'profile picture' }),
        requiredMsgEmpt:()=>this.page.getByText('Required'),
        requiredMsgEmptUsername:()=>this.page.getByText('Required').first(),
        requiredMsgEmptPassword:()=>this.page.getByText('Required').nth(1)

    }

    //définir les méthodes(actions)
    async remplirUserName(user:string){
        await this.element.userName().fill(user)  
    }
    async remplirPassword(pwd:string){
        await this.element.password().fill(pwd)
    }
    async clickLogin(){
        await this.element.loginbtn().click()

    }
    async seConnecter(user:string,pwd:string){
        await this.remplirUserName(user)
        await this.remplirPassword(pwd)
        await this.clickLogin()
    }
    async errorMsg(): Promise<string|null> {
        return await this.element.invalidMsg().textContent()
    }
    BtnLogout(){
        return this.element.logOutBtn()
    }
    nameVerif(){
        return this.element.userNameDashboard()
    }
     async clickOnUserNameOpenMenu(){
        await  this.element.userNameDashboard().click()
    }
    usernameRequiredVerif(){
        return this.element.requiredMsgEmptUsername()
    }
     passwordRequiredVerif(){
        return this.element.requiredMsgEmptPassword()
    }
       requiredVerif(){
        return this.element.requiredMsgEmpt()
    }

}

