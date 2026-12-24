// template literals

let product="laptop";
let price=1000;
let quantity=2;

let total=price* quantity;
console.log(`product : ${product},  price:${price},quantity:${quantity},total : ${total}`);


// task 1 
// calculator
let a =20;
let b =10;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

// task 2 student 
const name="ganesh";
const marks=75;

if (marks>=40){
    console.log("pass");
}
else{
    console.log("fail");
}

// task login 
let username="admin";
let pass=1234;

if (username==="admin" && pass===1234){
    console.log("login as admin");

}
else {
    console.log("unauthorized login");

}


// task 4 product bill 

const products="keyboard";
const prices=1200;
const qty=3;

let total_price=prices*qty;

console.log(`product :${products},price: ${1200},quantity: ${qty},total price: ${total_price}`);
