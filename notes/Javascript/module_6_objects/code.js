let student = { 
        name: "Yash", 
        age: 22, 
        course: "electronics and Computer science",
        marks: 80 };  
console.log(student.name); // dor notation 

console.log(student["age"]);  //bracket notation ;


let product = { name: "Laptop", price: 50000 };


product.brand = "dell"; // Add
product.price = 48000;  // update
delete product.brand // delete

console.log(product);




let new_student = {
 name: "nami",
 address: { city: "thane", state: "Maharashtra" }
};
console.log(new_student.address.city);


// object method 

let user = {
 name: "ganesh",
 greet: function () {
 console.log("Hello, " + this.name);
 }
};
user.greet();


//looping through object 

let student_1 = { name: "ashish", age: 22, marks: 85 };
for (let key in student_1) {
 console.log(key, student_1[key]);
}


// build in methos 

let student_2 = { name: "devi", age: 23 };
console.log(Object.keys(student_2));
console.log(Object.values(student_2));
console.log(Object.entries(student_2));


// Checking Whether a Property Exists

let employee = { name: "Rahul", salary: 30000 };
console.log("name" in employee); // true
console.log("email" in employee); // false
console.log(Object.hasOwn(employee, "name")); // true


// Arrays of Objects — Very Important 

let students = [
 { name: "Amit", marks: 75 },
 { name: "pooja", marks: 92 },
 { name: "Rahul", marks: 35 },
 { name: "kuruja", marks: 68 }
];
for (let i = 0; i < students.length; i++) {
 if (students[i].marks >= 40) {
 console.log(students[i].name + " passed");
 } else {
 console.log(students[i].name + " failed");
 }
}


//Copying and Combining Objects

let user1 = { name: "Yash", age: 22 };
let copiedUser = { ...user1 };
let changedUser = { ...user1, age: 23 };
let details = { name: "Yash" };
let course = { skill: "JavaScript" };
let combined = { ...details, ...course };

console.log(combined);


//  prasctice question 

let student1={
        name:"ganesh",
        age:23,
        course: "full stack development",
        marks:70

}

console.log(student1);
console.log(student1.age);
console.log(student1["course"]);

student1.email="ganesh23355rkm@gmail.com";
student1.marks=75;

console.log(student1);

delete student1.email;
console.log(student1);

let employee1 = { name: "punit", salary: 40000 ,
         address: { city: "thane", state: "Maharashtra" }

};

let user2 = {
 name: "ganesh",
 area: function (a,b) {
        console.log(`area of rectangel is ${a*b} sq.ft`);
 }
};
user2.area(10,20);


let student_3 = { name: "kush", age: 22 };
console.log(Object.keys(student_3));
console.log(Object.values(student_3));
console.log(Object.entries(student_3));