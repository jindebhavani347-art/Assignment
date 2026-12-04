interface emptemplate{
    "name": string,
    "phone": number,
    "address":{
        "plot": number
    }
}


let emp1 : emptemplate = {
"name": "bhavani",
    "phone": 234,
    "address":{
        "plot": 3456
    }
}

for(let empprint in emp1){
//console.log(empprint, emp1[empprint as keyof emptemplate]);
}
//First Store all the transactions in any data structure of Your Choice from collections, and by using
//Loops and conditional statements
//1. Print total number of credit and debit transactions completed
//2. Print the total amount credited and debited in account
//3. Print total amount remaining at the end in Bank Account
//4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
//Transaction with Amount” and also print total number of suspicious transactions
//Positive value refers Credit and Negative refers Debit Transaction
//Transactions Amount
//1 50000
//2 -2000
//3 3000
//4 -15000
//5 -200
//6 -300
//7 4000
//8 -3000

let tras:Map <number,number> = new Map();
tras.set(1,50000);
tras.set(2 ,-2000);
tras.set(3,3000);
tras.set(4, -15000);
tras.set(5 ,-200);tras.set(6 ,-300);tras.set(7, 4000);tras.set(8 ,-3000);
let debit=0;
let dc=0;
let cc=0;
let cr=0;
let ss=0;
for(let first of tras.values()){
    if(first<0){
debit += first;
dc++;
    }else {
    cr += first;
    cc++;
  }
if(first <= -10000 || first >= 10000 ){
    console.log("suspisials ");
    ss++;
    
}

}
console.log(tras);
console.log(cr , debit);
console.log(`totdal count of credit and debit :${cc},${dc}`);
console.log("remain amout :" , cr + debit);
console.log("suspitous" + ss);



