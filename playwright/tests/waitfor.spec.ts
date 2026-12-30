import {test, expect} from "@playwright/test";

//this cod eis to wait for the  element
/*@Test
public void  timefor(){
page.navigate("https://the-internet.herokuapp.com/dynamic_loading/1");
    page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Button Triggering AJAX Request")).clcik();
    page.locator("#spinner").waitFor(new Locator.waitForOptions()
.setState(WaitForSelectorState.HIDDEN)
.setTimeout(20000));
assertThat(page.locator(".bg-success")).isVisisble();
assertThat(page.locator(".bg-success")).hasText("Data loaded with AJAX get request.");
assertThat(page.locator(".bg-success")).hasText("Data loaded with AJAX get request.", new LocatorAssertion.HasTextOptions().settimeout(2000));
}*/


test("waifor",async({page})=>{
   await page.goto("http://uitestingplayground.com/ajax");
await page.getByRole("button", {name :"Button Triggering AJAX Request"}).click();
 await page.locator("#spinner").waitFor({state : 'visible'});
  await page.locator("#spinner").waitFor({state : 'hidden', timeout :20000});
  await expect (page.locator(".bg-success")).toBeVisible();
   await expect (page.locator(".bg-success")).toHaveText("Data loaded with AJAX get request.");
})

//or
//await expect (page.locator(".bg-success")).toHaveText("Data loaded with AJAX get request.", {timeout :30000});