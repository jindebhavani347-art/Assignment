abstract class ab{
    abstract some():void;
    add(){
        console.log("non abstract method");
    }
}
class cd extends ab{
    some(): void {
        console.log("abstract method implimantion in child class");
    }
}
let c=new cd();
c.some();
c.add();