//scope
// var a=100;
// let b= 40;
// {
//     var a=10
//     let b=20
//     const c =30
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// console.log(a);
// console.log(b);


// const a= 40;
// {
//         const a=20 
//    {
//     const a =30
//     console.log(a);
//    }    
// }
// console.log(a);

//closure
// function x(){
//     var a = 7;
//     function y(){
//         console.log(a)
//     }
//     a=100
//     return y
// }
// var z= x()
// console.log(z)
// z()

function  attachEventListners(){
    let count= 0 ; 
    document.getElementById("clickMe").addEventListener("click",function xyz(){
        console.log("Button clicked",++count)
    })
}
attachEventListners()