// function a(){
//     var b=10;
//     c();
//     function c(){
//         console.log(b)
//     }
// }
// a()


function even(arr){
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            console.log("is even")
        }else{
            console.log("is odd")
        }
    }
}

