//take sring input and retun number of ovels in the given string

/*function vc(str){
   let count = 0;
    for(let i=0;i<str.length;i++){
        if(str.charAt(i) ==="a"||str.charAt(i) ==="e"||str.charAt(i) ==="i"||str.charAt(i) ==="o"||str.charAt(i) ==="u"){
             count ++;
        }
    }
    return count;
}
let numberofovers = vc("hellow");
console.log(`noofvowls ${numberofovers}`);*/
//same with arrow funtion

let nc =(str)=>{
   let count = 0;
    for(let i=0;i<str.length;i++){
        if(str.charAt(i) ==="a"||str.charAt(i) ==="e"||str.charAt(i) ==="i"||str.charAt(i) ==="o"||str.charAt(i) ==="u"){
             count ++;
        }
    }
    return count;
}
let numberofovers = nc("hellowoo");
console.log(`noofvowls ${numberofovers}`);


