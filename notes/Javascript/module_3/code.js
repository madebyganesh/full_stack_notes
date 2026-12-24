let amount=16000;
if  (amount>10000){
    console.log("25% dicount");

}
else{
    console.log("upto 10% discount");
}

// stock check 

let stock =10;
if (stock>8){
    console.log("avalaible");

}
else if(stock <3){
    console.log("low stock ");
} 

else{
    console.log("no stock");
}

// check the number is positive or negative

let num=10

if (num>0){
    console.log("number is positive ");
}
else if (num>0){
    console.log("number is negative ");
}
else if(num===0) {
    console.log("number is zero");
}
else {
    console.log("please enter the number ");
}

// even odd 

let number=12;

if (number % 2==0){
    console.log("number is even ");
}
else{
    console.log("number is odd");
}

// grade calculator

let marks=82;
if (marks>90){
    console.log("A +");

}else if(marks>=80 && marks<=89){
    console.log("A");
}else if (marks>=70 && marks<=79){
    console.log("B");

}else if (marks>=60 && marks<=69){
    console.log("C");
}
else if (marks>=40 && marks<=59){
    console.log("D");
}
else {
    console.log("fail")
}

// print 1 to 20 
let i ;
for (i=1;i<=20;i++){
    console.log(i);
} 


console.log("even number ","\n");
// print even number 1 to 50 

let j;

for (j=1;j<=50;j++){
    if(j%2===0){
        console.log(j);

    }
}

console.log("\n");

// login system 

let username="admin";
let pass=1234;

if (username==="admin" && pass===1234){
    console.log("login successful");

}
else {
    console.log("unauthorized login");

}

console.log("\n");

// multiplication table 

let no=10;
let k;
for (k=1;k<=10;k++){
    console.log(`${no} x ${k} = ${no*k}`);
}



