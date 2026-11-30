// this code is to print the then given user number like  if inout is 5 the arry to print 12345
let givenum =prompt("give input");
let arr = [];
for(var i=1;i<=givenum;i++){
    arr[i-1]= i;
}
//to tacalute sume of all arys
let sum=arr.reduce((result,current)=>
{
    return result+current;
}
);
console.log(sum);