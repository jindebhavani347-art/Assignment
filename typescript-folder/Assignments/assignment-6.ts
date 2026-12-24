let str :string = "java is";
let arr :string [] =str.split(" ");
function rev(w :string):string{
let temp :string = "";
  for (let i = w.length - 1; i >= 0; i--) {
    temp += w.charAt(i);
  }
  return temp;
}

for(let i=0;i<arr.length;i++){
    let word=arr[i];
if (word !== undefined) {
let m :Map<string,number>=new Map();
if (word !== undefined) {
  m.set(word,(m.get(word )|| 0)+1);
}

for(let n of m.keys()){
if(n === "java"){
   console.log(m.get(n));
console.log(arr.indexOf("java"));
}
}

    arr[i] = rev(word);
  }

}
  console.log(arr);



