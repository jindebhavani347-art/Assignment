import {test,expect } from "@playwright/test"
/*@Test
public void drop(){
page.navigate("https://demoqa.com/select-menu");
page.getByPlaceholder("Select Option").fill("grop");
page.getByRole(AriaRole.OPTION, new Page.GetByRoleOptions().setName("A root option")).click();
assertThat(page.getByPlaceholder("Select Option")).hasValue("A root option");

page.getByPlaceHolder("Select Title").click();
page.getByRole(AriaRole.OPTION, new Page.GetByRoleOptions().setName("Ms.")).click();
assertThat(page.getByPlaceHolder("Select Title")).hasValue("Ms.");


page.locator("#oldSelectMenu").selectOption(new SelectOption().setValue(2))
page.getByPlaceholder("Select...").

page.getByRole(AriaRole.OPTION, new Page.GetByRoleOptions().setName("Black")).click();
String [] cour= {"Black", "Blue"};
mutilp(cour);
page.locator("#oldSelectMenu").selectOption(new SelectOption().setValue(opel));

}
public void mutilp(String [] ar){
page.getByRole(AriaRole.OPTION, new Page.GetByRoleOptions().setName(ar)).click();}*/

test("dropdown", async ({page})=>{

  await  page.goto("https://demoqa.com/select-menu");
await  page.locator("#react-select-2-input").fill("ro");
await  page.getByRole("option", {name:"A root option"}).click();
await  expect(page.locator(".css-1dimb5e-singleValue")).toHaveText("A root option");

await  page.locator("#selectOne").click();
await  page.getByRole("option", {name:"Ms."}).click();
await  expect(page.locator("(//div[@class='css-hlgwow']/child::div[@class='css-1dimb5e-singleValue'])[2]")).toContainText("Ms.");

  await page.locator('#oldSelectMenu').selectOption({ value: '2' });
  await expect(page.locator('#oldSelectMenu')).toHaveValue('2');

 await mutilp(page, ['Black', 'Blue']);
  await page.locator('#cars').selectOption({ value: 'opel' });
  await expect(page.locator('#cars')).toHaveValues(['opel']);

});
async function mutilp(page: any, ar: string[]) {
  for (const a of ar) {
    await page.locator('#react-select-4-input').fill(a);
    await page.locator('#react-select-4-listbox')
      .getByRole('option', { name: a }).click();
  }
}

