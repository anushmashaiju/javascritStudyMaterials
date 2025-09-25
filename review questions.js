let theme;
console.log(theme);

function setTheme() {
  let theme;
  console.log(theme);
  function updateTheme() {
    theme = 'dark';
    console.log(theme);
  }
  theme = 'light';
  updateTheme();
  console.log(theme);
}

theme = 'default';

setTheme();
// Output : undefined undefined dark dark

// Problem 4 : lexical scope
let c;
console.log(c);
function F() {
  console.log(c);
  c = 3;
}
c = 2;
F();

// Output : undefined 2

const thanos = {
  name: 'THANOS',
  snap: function () {
    return `${this.name} snapped the finger and half of the universe ${
      this.name === 'THANOS' ? 'disappeared' : 'came back'
    }`;
  },
};

const ironman = {
  name: 'IRON MAN',
};

const bindedFunction = thanos.snap.bind(ironman);
console.log(bindedFunction());
//OUTPUT : IRON MAN snapped the finger and half of the universe came back

function fn1() {
  let fnCallCount = 1;
  function innerFn(arg) {
    if (arg === 0) {
      return fnCallCount;
    }
    fnCallCount++;
    return innerFn;
  }
  return innerFn;
}

const func1 = fn1();
// console.log(func1(1)(1)(1)(0));


const bookings = [
  { name: "John Doe", status: "confirmed", services: ["Haircut", "Shaving", "Facial"] },
  { name: "Jane Smith", status: "not confirmed", services: ["Massage", "Hair Spa"] },
  { name: "Alex Johnson", status: "confirmed", services: ["Manicure", "Pedicure"] },
  { name: "Emily Brown", status: "not confirmed", services: ["Hair Coloring", "Makeup"] }
];

const confirmedServices = bookings
  .filter(booking => booking.status === "confirmed")
  .map(booking => booking.services)
  .flat(); // flatten into a single array

console.log(confirmedServices);
// Output: ["Haircut", "Shaving", "Facial", "Manicure", "Pedicure"]



const students = [
  {
    name: "John Doe",
    class: "10A",
    subject: "Mathematics",
    marks: [85, 90, 78, 92, 88]
  },
  {
    name: "Jane Smith",
    class: "10A",
    subject: "History",
    marks: [80, 85, 88, 90, 82]
  },
  {
    name: "Alex Johnson",
    class: "10B",
    subject: "physics",
    marks: [75, 80, 78, 85, 79]
  },
  {
    name: "Emily Brown",
    class: "10B",
    subject: "History",
    marks: [88, 92, 85, 87, 90]
  },
  {
    name: "Michael Lee",
    class: "10A",
    subject: "physics",
    marks: [95, 98, 92, 96, 94]
  }
];

console.log(students);



