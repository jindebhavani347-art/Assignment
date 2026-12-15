class parent{
    brand="tyota";
    start(){
        console.log("paren mehtod");
    }
}
class child extends parent
{
    brand="switch";
start(){
      console.log("child mehtod");
}
    print(){
console.log(this.brand);   // (Child's variable)
    this.start(); // "Honda: Child engine started" (Child's method)
    super.start();
}
}
let c = new child();
c.print();
