interface ab{
    add():void;
    mutiple():void;
}
class cd implements ab{
    add(){
        console.log("cd chilsinterface");
    }
    mutiple(): void {
         console.log("cd chilsinterface");
    }
}
let d=new cd();
d.add();
d.mutiple();
