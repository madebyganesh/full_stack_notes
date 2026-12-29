// Module 8 - Practice Assignments (1 to 19)

import { add, multiply } from "./math.js";
console.log(add(2, 3), multiply(2, 3));



/*

// Pehle: function subtract(a, b) { return a - b; }
const subtract = (a, b) => a - b;
console.log(subtract(10, 4));

const square = num => num * num;
console.log(square(6));

const sName = "Yash", sAge = 22, sCourse = "Computer Engineering";
console.log(`Name: ${sName}, Age: ${sAge}, Course: ${sCourse}`);

const [first, , third] = [100, 200, 300]; 
console.log(first, third);

const userA = { name: "Yash", email: "yash@example.com", age: 22 };
const { name, email } = userA;
console.log(name, email);

const { name: fullName } = userA;
console.log(fullName);

const arr1 = [1, 2], arr2 = [3, 4];
console.log([...arr1, ...arr2]);

const userB = { ...userA, city: "Mumbai" };
console.log(userB);

const sum = (...nums) => nums.reduce((total, n) => total + n, 0);
console.log(sum(10, 20, 30, 40));

const bill = (price = 100, quantity = 1) => price * quantity;
console.log(bill(), bill(250), bill(250, 4));

const brand = "Dell", model = "Inspiron";
const laptop = {
  brand,
  model,
  info() {
    return `${this.brand} ${this.model}`;
  }
};
console.log(laptop.info());

const profile = { address: { city: "Mumbai" } };
console.log(profile.address?.city);
console.log(profile.company?.location?.city);




const product = { pName: "Mouse", price: 500, stock: 10 };
const { pName, price } = product;
console.log(pName, price);

const products = [
  { title: "Mouse", price: 500 },
  { title: "Keyboard", price: 1200 }
];
const updated = products.map(p => ({ ...p, price: Math.round(p.price * 110) / 100 }));
console.log(updated);

const students = [
  { name: "Yash", score: 85 },
  { name: "Rahul", score: 55 },
  { name: "Priya", score: 72 },
  { name: "Amit", score: 60 }
];
console.log(students.filter(s => s.score > 60));

// Numbers alag-alag bhi de sakte hain, ya array ko spread karke
const largest = (...nums) => Math.max(...nums);
const marks = [12, 89, 45, 7];
console.log(largest(...marks));

*/





