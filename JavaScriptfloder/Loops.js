
//to print even num form 1 to 100

/*for(let i=1;i<=100;i++){
    if(i%2==0){
    console.log("even number : ", i );
    }
}*/

//for(let i=1;i<=100;i++){
  //  if(i%2 !==0){
   // console.log("even number : ", i );
    //}
//}

//create a game number where you staert with random number .ask user ot keep geusing the number until user gues the right value

let num=2;
let userinput = prompt("guess the number");

while(userinput !=num){
    userinput=prompt("wronge num try agin");  
}
console.log("winner", "num is" , num);