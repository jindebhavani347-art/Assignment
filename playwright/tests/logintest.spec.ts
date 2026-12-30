import {test ,expect } from '@playwright/test'

test("login", async({page})=>{
    /*@Test
    public void login(){
page.getByRole(AriaRole.TEXTBOX, new Page.GetByRoleOptions().setName("Text input")).fill(username);
page.getByRole(AriaRole.TEXTBOX, new Page.GetByRoleOptions().setName("Password")).fill(pawd);
//Textarea
page.getByRole(AriaRole.TEXTBOX, new Page.GetByRoleOptions().setName("Textarea")).fill("pawd");
Locator submit=page.getByText("Submit");
submit.scrollIntoViewIfNeeded();
submit.click();
assertThat(page).hasURL(Pattren.complie("*.web/submitted-form..*"));
assertThat(page.locator("#message")).hasText("Received!");
    }*/

await page.goto("https://www.selenium.dev/selenium/web/web-form.html");
await page.getByRole('textbox', { name :"Text input"}).fill("username");
await page.getByRole('textbox', { name :"Password"}).fill("pawd");
//Textarea
await page.getByRole('textbox', { name :"Textarea"}).fill("pawd");
const  submit=page.getByText("Submit");
await  submit.scrollIntoViewIfNeeded();
await submit.click();
await expect(page).toHaveURL(/\/selenium\/web\/submitted-form\.html/);
const message=  page.locator("#message");
await expect(message).toHaveText("Received!");


})