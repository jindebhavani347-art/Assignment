   import {test ,expect,} from '@playwright/test';
   //import * as fs from 'fs';
   import * as xlsx from 'xlsx';

   test ("assignmne", async ({page})=>{
//1. Enter URL and Launch the application (https://demoqa.com/automation-practice-form)
//page.navigate(https://demoqa.com/automation-practice-form);
await page.goto("https://demoqa.com/automation-practice-form");
//Wait for Page-load
//page.waitForLoadState();
//Enter First name and Last name
//page.getByPlaceHolder("First Name").fill("name");
await page.getByPlaceholder("First Name").fill("name");
await page.getByPlaceholder("Last Name").fill("name");
//4. Enter Email
await page.locator("#userEmail").fill("exapl@gamil.com");
//5. Select Gender (Male)
await gender(page, "Male");
//6. Enter mobile number
await page.getByPlaceholder("Mobile Number").fill("567865454");
//7.Select DOB (1-Feb-1991)
await page.locator("#dateOfBirthInput").fill("1-Feb-1991");
//8.Search and Select Computer Science and English

await subject(page, ["Computer Science","English"]);

//9.Select Hobbies as Sports and Reading
await hobbies(page,"Sports");
await hobbies(page,"Reading");
//10.Upload photo
// /page.locator(".uploadPicture").setInputFiles(Paths.get('*/downlaod'));
//await page.locator(".uploadPicture").setInputFiles('*/downlaod');
//click submit
//page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("submit")).click();
await page.getByRole('button', {name : "Submit"}).click();
   }

   )

async function gender(page :any , gener:string){
    ////input[@name="gender"]/following-sibling :: label[text()="Male"]
    await page.locator("xpath=//input[@name='gender']/following-sibling::label").filter({hasText : new RegExp( `^${gener.trim()}$`,'i')}).click();
}

async function subject(page :any , subject:string[]){
let  drop = await page.locator("//input[@id='subjectsInput']");
    for(const su of subject){
await drop.fill(su);
let d=await page.locator(`xpath=//div[contains(@class,'subjects-auto-complete__menu-list')]/child::div[text()="${su}"]`);
await d.click();

    }

//await page.locator(`xpath=//div[contains(@class,'subjects-auto-complete__menu-list')]/child::div[text()="${subject}"]`).click();

}
async  function hobbies (page:any ,hobbie :string) {
    await page.locator("xpath=//input[@type='checkbox']/following-sibling::label").filter({hasText :hobbie}).click();
}

