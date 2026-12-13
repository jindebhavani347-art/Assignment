//empy with bones percentage
let reword = 5000;
function emp(
  empname: string,
  salary: number,
  exp: number,
  rate: number):[string, number]{
    let hike = 0;
  let hikeper = 0;
    if(rate >=4.0){
        let bonuce=15000;
        hike=(salary* 0.15)+bonuce;
         hikeper=hike/salary*100;
        if( exp>=5){
        hike += reword;
    }
     hikeper=hike/salary; 
    }else if(rate>=3 && rate<4){
        let bonuce =12000;
        hike = (salary * 0.10) + bonuce;
        if(exp>=5){
             hike += reword;
        }
        hikeper=hike/salary*100;
    }else{
         let bonuce =300;
       hike=(salary*0.03)+bonuce;
        
        if(rate>=3 && rate<4 && exp>=5){
             hike += reword;
        }
        hikeper=hike/salary *100;
    }
        return [empname,  hikeper];
}
let empbonus : Map<String,number> =new Map();
let arry:[string, number, number, number][]=
[["alice",75000,5.1,4.2],
["bob",68000,3.2,3.8],
["carol",82000,7.1,4.5],
["davis",90000,10.1,2.5],
["eve",60000,2.4,3.5]];

for(const [name, salary, exp, rate] of arry){
   const [empname,hikeper] = emp(name, salary, exp, rate);
   empbonus.set(empname,hikeper);
   console.log(`${empname}: ${hikeper}%`);
}