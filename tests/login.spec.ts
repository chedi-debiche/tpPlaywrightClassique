import {expect,test} from "@playwright/test"


import { loginPom } from "../pages/loginPOM"

let lp : loginPom

test.beforeEach("setup",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    lp = new loginPom(page)
})

test("CT01 login valide",{tag :"@loginValide @passant @tnr"},async({page})=>{
    await lp.seConnecter("Admin","admin123")
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    await lp.clickOnUserNameOpenMenu()
    await expect(lp.BtnLogout()).toBeVisible()
})


test("CT02 Connexion avec un mauvais mot de passe",{tag:"@badPassword"},async({page})=>{
    await lp.seConnecter("Admin","chedi")
    await expect(await lp.errorMsg()).toBe("Invalid credentials")
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
})
test("CT03 Connexion avec un username inconnu",{tag:"@badUsername"},async({page})=>{
    await lp.seConnecter("toto","admin123")
    await expect(await lp.errorMsg()).toBe("Invalid credentials")
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})
test("CT04 Connexion avec un username vide",{tag:"@emptyUsername"},async({page})=>{
    await lp.seConnecter("","admin123")
    await expect (lp.requiredVerif()).toHaveText("Required")
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})
test("CT05 Connexion avec un password vide",{tag:"@emptyPassword"},async({page})=>{
    await lp.seConnecter("Admin","")
    await expect (lp.requiredVerif()).toHaveText("Required")
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})
test("CT06 : Connexion avec les deux champs vides",{tag:"@emptyFields"},async({page})=>{
    await lp.seConnecter("","")
    await expect (lp.usernameRequiredVerif()).toHaveText("Required")
    await expect (lp.passwordRequiredVerif()).toHaveText("Required")

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})

test("CT07 : Accès au dashboard sans être connecté",{tag:"@testToken"},async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})