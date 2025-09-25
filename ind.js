//Question 1 - return only details of those who scored more than 60

const students = [
    {
      name: "John Doe",
      rollNumber: "10",
      marks: 80,
    },
    {
      name: "Jane Smith",
      rollNumber: "17",
      marks: 69,
    },
    {
      name: "Michael Johnson",
      rollNumber: "16",
      marks: 35,
    },
  ];

  //for loop
  // let output = []
  // for (let i = 0; i < students.length; i++) {
  //   if (students[i].marks > 60) output.push(students[i])   
  // }
  // console.log(output);
  
//filter
// const result=students.filter((stu)=>{
//     return stu.marks>60
// })
// console.log(result);


// Array.prototype.MyFilter =function(cb){
// let output =[];
// for (let i=0;i<this.length;i++)
//   {
//     if(cb(this[i])) output.push(cb(this[i]));
// }
// return output;
// }


//Questions 3 - more than marks 60  and roll number  greater than 15
//question 4  sum of marks  of all students
//question 5  Retrun only names of studetns  who scored more than 60
//Question 6 - return total marks  for studetns with  marks  greater than 
//             60 after 20 marks have been added to those  who scored less than 60.

//3.
// const output = students.filter((stu)=>{
//   return (stu.marks>60 && stu.rollNumber>15);

// })
// console.log(output)

//4.
// const totalMark = students.reduce((sum,students)=>{
//   return sum+students.marks;  
// },0)
// console.log(totalMark)

//5.
  // let output = []
  // for (let i = 0; i < students.length; i++) {
  //   if (students[i].marks > 60) output.push(students[i].name)   
  // }
  // console.log(output);


//6.
students.forEach(student => {
  if (student.marks < 60) {
      student.marks += 20;
  }
});
const totalMarks = students
    .filter(student => student.marks > 60)
    .reduce((acc, student) => acc + student.marks, 0);

console.log(totalMarks);
