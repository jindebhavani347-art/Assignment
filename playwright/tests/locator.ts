//to locate get by role is the like tag should be button, textboax ,checkbo and the text on thsi as name
//<textbox type="submit" id="submit" class="btn btn-primary" fdprocessedid="vpkacl">Submit</textbox>
//awit page.getByRole('textBox',{'Submit'}) ///herre in value plce we will chek first text ig it is not then we will go to attribut arril-lable=value that value of attribut title 
//<button> → button

//<input type="text">, <input type="email">, <input type="password">, <input type="search">, <input type="tel">, <input type="url">, <textarea> → textbox

//<input required="" autocomplete="off" placeholder="First Name" id="firstName" class=" mr-sm-2 form-control" type="text" fdprocessedid="30p0s6">

//await page.getByPlaceHolder("First Name");

//get by text
//<textbox type="submit" id="submit" class="btn btn-primary" fdprocessedid="vpkacl">Submit</textbox>
//await page.getByText("Submit");
//<span id="stateCity-label">State and City</span>
//<div role="combobox" aria-labelledby="stateCity-label"></div>
//fro thei scan we use getby labe or the lable should be in the arrtribut and the CSSMathValue
//await page.getByLabel('stateCity-label');

//as per my understing is gt by role is only were we mention the tags and then attribut value rest all the getby tesct , getby place HTMLModElement, label value all should have attribut and value

////<div role="combobox" data-testid="stateCity-label"></div>
//await pageXOffset.getByTestId("stateCity-label");

//CSS
//await page.locator('tagename@id');or await page.locator(@id);
//await page.locator('tagename#calss');
//await page.locator('tagename[any arttibut ="value"]');
//await pageXOffset.locator('textarea[title="search"]')
//advance css were  are go ing to parent grand child 
//<div class="login">
  //<input type="submit" class="button" value="Log In" />
//</div>
//await page.locator('div>input[value="Log In"]')
//XPath

//await page.locate("//div[@calss='have']");
//await page.locate("//div[text() ='have']");
//await page.locate("//div[contains(text() ,'have']");
//await page.locate("//div[contains(@calss ,'have']");