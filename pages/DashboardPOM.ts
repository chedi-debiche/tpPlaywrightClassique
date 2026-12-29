import { Page } from "@playwright/test";

export class DashboardPOM {
    readonly page : Page
    constructor(P:Page){
        this.page = P;

    }
    //definir les locators 
    element = {
        logOutBtn:()=>this.page.getByRole('menuitem', { name: 'Logout' }),
        userNameDashboard:()=>this.page.getByRole('banner').getByRole('img', { name: 'profile picture' })
    }

    //définir les méthodes(actions)
   
    BtnLogout(){
        return this.element.logOutBtn()
    }

    nameVerif(){
        return this.element.userNameDashboard()
    }

     async clickOnUserNameOpenMenu(){
        await  this.element.userNameDashboard().click()
    }
   

}

