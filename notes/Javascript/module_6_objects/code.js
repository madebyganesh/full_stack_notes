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
let details = { name: "ganesh" };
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
for (let i in student_3){
        console.log(i,student_3[i]);

}

console.log(Object.keys(student_3));


let products=[
        {name:"laptop",price:50000},
        {name:"phone",price:40000},
        {name:"earphone",price:1000},
        {name:"bluetooth_spearker",price:5000},
        {name:"printer",price:20000}
];

console.log(products[0].price);




let students1 = [
 { name: "Amit", marks: 75 },
 { name: "pooja", marks: 92 },
 { name: "Rahul", marks: 35 },
 { name: "kuruja", marks: 68 }
];
for (let i = 0; i < students1.length; i++) {
 if (students1[i].marks >= 40) {
 console.log(students1[i].name + " passed");
 } else {
 console.log(students1[i].name + " failed");
 }
}



function getDiscountedPrice(product1) {
    return product1.price - (product1.price * product1.discount / 100);
}


const product1 = {
    name: "Laptop",
    price: 50000,
    discount: 10
};

console.log(getDiscountedPrice(product1)); 


const products1 = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 30000 },
    { name: "TV", price: 60000 }
];

let mostExpensive = products[0];

for (let i = 1; i < products1.length; i++) {
    if (products1[i].price > mostExpensive.price) {
        mostExpensive = products1[i];
    } else {
        mostExpensive = mostExpensive;
    }
}

console.log("Most Expensive Product:", mostExpensive.name);
console.log("Price:", mostExpensive.price);