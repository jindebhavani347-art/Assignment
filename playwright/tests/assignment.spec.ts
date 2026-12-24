import {test,expect, Locator, Page} from "@playwright/test";
//1. Launch application using url (https://parabank.parasoft.com/parabank/index.htm)

test("assignment", async({page})=>{
    //page.navigate("https://parabank.parasoft.com/parabank/index.htm");
await page.goto("https://parabank.parasoft.com/parabank/index.htm");
//2.verify application logo is displayed
//<img src="images/logo.gif" alt="ParaBank" width="136" height="31" border="0" class="logo" title="ParaBank">
//assertThat(page).hasTitle("ParaBank");
let tile=page.getByAltText("ParaBank");
await expect(tile).toBeVisible();
//3.Verify application caption displayed as "Experience the difference"
//assertThat(page.locator(".caption)).hastext("Experience the difference");
await expect(page.locator("p.caption")).toHaveText("Experience the difference");
//4.Enter invalid username
//<p><b>Username</b></p>
//<div class="login"><input type="text" class="input" name="username" fdprocessedid="qi5isf"></div>
//page.getByRole(AriaRole.TEXTBOX, new Page.GetByRoleOptions().setName("Username")).fill("abc");
await page.locator('input[name ="username"]').fill("abc");//'textBox'
//5.Enter empty Password
//<div class="login"><input type="password" class="input" name="password" fdprocessedid="abn55"></div>
await page.locator('input[name ="password"]').fill(" ");
//6.Click on login button
// /<div class="login"><input type="submit" class="button" value="Log In" fdprocessedid="kbi0gq"></div>
//page.getByRole(AriaRole.BUTTON, new Page.GetRoleOptions().setName("Log In")).click();
await page.locator( 'input[value="Log In"]').click();
//7.Verify the error message "Please enter a username and password."
//<div id="rightPanel"><h1 class="title">Error!</h1><p class="error">Please enter a username and password.</p></div>
//Locator text=page.getByText("Please enter a username and password.");
//assertThat(text).hasText("Please enter a username and password.");
let text =page.getByText("Please enter a username and password.");
await expect(text).toHaveText("Please enter a username and password.");
//8.Click on admin page link
//<ul class="leftmenu">
//  <li class="Solutions">Solutions</li>
 // <li><a href="about.htm">About Us</a></li>
  //<li><a href="services.htm">Services</a></li>
  //<li><a href="http://www.parasoft.com/jsp/products.jsp">Products</a></li>
  //<li><a href="http://www.parasoft.com/jsp/pr/contacts.jsp">Locations</a></li>
  //<li><a href="admin.htm">Admin Page</a></li>
//</ul>
//page.getByRole(AriaRole.LISTITEM).filter(new locator.FiterOptions().setHasText("Admin Page")).click();
async function listitem(page:any, name:string){
     await page.getByRole('listitem').filter({hasText : name}).click();
}
let items=await listitem(page,"Admin Page");

//await page.getByRole("listitem",{name :"Admin Page"}).click();
//select the option "soap" from dba mode radio butto
	
    //Locator table= page.locator(".form");
    //table.page.getByRole(AriaRole.ROW).filter(new Locator.FilterOptions().setHasValue("soap")).click();
  await page.locator("#accessMode1").check();
  //Scroll to element dropdown
 let scroll= await page.locator("#loanProvider");
 scroll.scrollIntoViewIfNeeded();
  //11.Select the option web service from the dropdown
  //page.locator("#loanProvider").seleectOption(new Selectoption().setVlaue("ws"));
 let sel=page.locator("#loanProvider");
 await sel.selectOption({value :"ws"});
//click on submit button
page.getByRole("button",{name:"Submit"}).click();
//13.verify submission is successful by validating success message
await page.getByText("Settings saved successfully.").isVisible();
//14.Click on services page link
await page.getByText("Services").click();
//15.wait for service page
//16.Scroll down till bookstore services table
let item=page.getByText("Bookstore services:");
await item.scrollIntoViewIfNeeded;
//17.get total rows of books store services table
let row=await page.locator("//span [@text()='Bookstore services:']/following-sibling::table[1]/tbody/tr").count();
console.log(count);
//get total columns of books store services table
let coloun=await page.locator("//span [text()='Bookstore services: ']/following-sibling::table[1]/tbody/tr[1]/td").count();
 console.log(coloun);
//19.Print table data (row wise and column wise data)*/
/*function tabledata(){
    for(let i=0;i<row;i++){
for(let j=0;j<count;j++){
let cell=await page.locator(`//span [text()='Bookstore services: ']/following-sibling::table[1]/tbody/tr[${i}]/td[{j}]`).allInnerTexts();

console.log(cell);

}
    }
}*/
})




/*


