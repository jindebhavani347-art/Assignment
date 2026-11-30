// this is to give like if user enters the name the user name shuld be : @given name and length of string

let giveninput = prompt("eneter name");
let usename = `@${giveninput}${giveninput.length}`;
usename = usename.replaceAll(" ", "");
console.log(usename.trim());
