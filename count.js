let count=0;
const nums=[0,1,2,3]

nums.forEach(num => {
    if(num){
        count=count+1;

    }
})
console.log(count)


//

/* 
if num is true then only count= count+1 works
num=0 this is false because of zero so count=0
num=1 count= 0+1=1
num=2 count= 1+1=2
num=3 count= 2+1=3
ans: 3
*/