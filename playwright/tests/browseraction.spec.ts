import { chromium, expect, test } from '@playwright/test';
//import {test , chromium} from '@playwright/test';//only whne we want to use owe own page otheri wise the paly will give us page
//import {test , chromium , expect} from '@playwright/test';//when we wnat assertion

//lets try broser action like nepage, reloa th epaege, click back buton in same page, froun arrow,
//new tab and previsu toolbar

/*test ('browsertest',async ({page})=>{
console.log("default page");
})
test('browserwithoenpagecreation',async ({})=>{
let BrowserEngine browser= await chromium.launch();//only to launch browser 
const browserWithUI = await chromium.launch({ headless: false });//to aluch in head lesss mode
let contxt = await browser.newContext();//context
let page= await  contxt.newPage();
await page.goto("www google");
await page.reload();
await page.goBack();
await page.goForword();
})
test('toopennewpageand' async({page})=>{
let newpage = await contxt.newPage();
await newpage.goto("newpage.com");
await page.brigToFront();// this will give the presu page 
let mpage= contxt.pages();
let secpage=mpage[1];//to get presu page like hpon form  1 page to other
await expect(secpage).toHaveURL("NEWPAGE");
await expect(page).toHaveTitle("google");
let url =await newpage.url();
await expect(url).toHaveURL("newpage.com")
})
//how to close particl pageXOffset
await page.close();
await browsercontext.close();*/