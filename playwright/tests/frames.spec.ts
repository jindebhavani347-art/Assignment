import {test , expect} from  "@playwright/test"
test("frmae", async ({page})=>{
/*
page.navigate("https://ui.vision/demo/webtest/frames/");
FrameLocator fl=page.frameLocator("//frame[@src="frame_1.html"]");
fl.locator("//input[@name="mytext1"]").fill("bhavani");//if i am clik the hole the frmae is gon so i am just adding
FrameLocator parent=page.frmalocator("frameset ");
Framelocator ch= parent.locator("/frame=src="frame_4.html");
loacor d=ch.locator("//input[@name="mytext3"]");
d.fill("bhavani");
assertThat(d.locator("//iframe[@src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]")).is Visible();
*/
 await page.goto("https://demoqa.com/nestedframes");
const parent=page.frameLocator("#frame1");
const textp=parent.locator("body");
expect(textp).toHaveText("Parent frame");
let child = parent.frameLocator("iframe[srcdoc='<p>Child Iframe</p>']");
let body=child.locator("p");
await expect(body).toBeVisible();
await expect(body).toHaveText("Child Iframe");

})