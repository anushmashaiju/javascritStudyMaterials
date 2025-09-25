// let name={
//     fname:"Anushma",
//     lname:"Shinu",
//      printfullName:function(){
//         console.log(this.fname+' '+this.lname);  //function as object

//      }
// }
// name.printfullName()

// let name2={
//     fname:"akshya",
//     lname:"lakshmi"
// }
// //function borrowing
// name.printfullName.call(name2)  //this is the old method

////////////////////////////////////////////////////////////////////

// let name={
//     fname:"Anushma",
//     lname:"Shinu"       
//      }

// let name2={
//     fname:"akshya",
//     lname:"lakshmi"
// }

// let printfullName =function(){
//     console.log(this.fname+' '+this.lname); 
// }
// printfullName.call(name)
// printfullName.call(name2) 

////////////////////////////////////////////////////////////////

let name = {
    fname: "Anushma",
    lname: "Shinu"
}

let name2 = {
    fname: "akshya",
    lname: "lakshmi"
}

let printfullName = function (age, place) {             //argument passing inside the function
    console.log(this.fname + ' ' + this.lname + ',' + age + ',' + place);
}
//call method
printfullName.call(name, 32, "Calicut") //call method used to call the object and argument in the function individually
//apply method
printfullName.apply(name2, [3, "Nallur"]) //apply method calling the object and argument in the functin in a array
//bind method
let print = printfullName.bind(name2, 3, "Nallur")
console.log(printfullName);
print()