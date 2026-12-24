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
    super.start();//only mehtods are asses uding supper key words if we wrte super.brand this is not allowed only methods not variable
}

}
let c = new child();
c.print();
