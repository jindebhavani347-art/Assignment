//to find a prime number input 7 output is true

function prime (a :number) : boolean{
for(let i =2;i*i < a;i++){
if(a%i==0){
    return false;
}
}
return true;
}
console.log(prime(8));
