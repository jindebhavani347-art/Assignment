//thisi sto find avg marks of entier class

/*let marks =[85,97,44,37,76,60];
let sum=0;
for(let m of marks){
sum += m;
}
let endavg =sum/marks.length;
console.log(`avg marksof student ${endavg}`);*/

//this is to find percentage arry and prin the arry 

let np=[250,645,300,900,50];
const dp=10/100;//this is beacuse each has 10 percent discound we are convertign in decimals
let dsp=0;
let final=0;
for(let i=0;i<np.length;i++){
  dsp=np[i]*dp
  final = np[i]-dsp;
  np[i]=final;
}
console.log(`final prize ${np}`);