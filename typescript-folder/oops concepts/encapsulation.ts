class first{
    private salary ="1200";
    protected project="servicenow";
    public name="bhavani";
   printall(){
    console.log("paernt" +this.salary);
    console.log("paernt" +this.project);
       console.log("paernt" +this.name);
   }
   public getsalary(){
    return this.salary
   }

}
class secand extends first{
    public emial ="abc@gmail";
    print(){
         console.log( "child "+ this.getsalary());//as sarly is preivte we use getter ad setter method
    console.log("child "+this.project);
       console.log("child "+this.name);
       console.log("child "+this.emial);
       this.printall();
    }
}
const secand1=new secand();
secand1.print();


class externalclass {
    f1 =new first();
    print(){
             //console.log( "external "+ this.f1.getsalary());
             this.f1.printall();//as sarly is preivte we use getter ad setter method
//project can not aacess as it itprotected
       console.log("external "+this.f1.name);
     
    }
     
    }

const extra =new externalclass();
extra.print();