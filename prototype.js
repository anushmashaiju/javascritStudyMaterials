let arr=["Anu","Shinu"]
let name={
    fname:"Anushma",
    lname:"Shinu",
     printfullName:function(){
        console.log(this.fname+' '+this.lname);  //function as object

     }
}
name.printfullName()