/*
function
function greet (name="guest"){
    console.log(`welcome to javascript:${name}`);

}

greet();
*/




/*
parameter 

function add(a,b){
        console.log(a+b);
}

add(10,20);

 return 

function multiply(c,d){
        return c*d;
}

console.log(multiply(2,5));

*/




/*
  expression
const divide=function(p,j){
        return p/j;
};

console.log(divide(4,5));

 arrow function 

const subtraction=(a1,b1)=>{
        return a1-b1;
}
console.log(subtraction(22,88));
*/



// callback function 


/*
function greets(name1,callback){
        console.log("hello "+name1);
}

function saybye(){
    console.log("goodbye!");

}

greets("ganesh",saybye);


*/



//higher order function 
/*
function calculate(a,b,operation){
    return operation(a,b);

}
const add1=(a,b)=> a+b;
const mul=(a,b)=>a*b;

console.log(add1(78,55));
console.log(mul(78,55));

variable scope 
global scope

const name1="ganesh"
function greet(){
    console.log(name1);
}
greet();
*/




//function scope


/*
function test (){
    const message="hello";
    console.log(message);
}

test();

console.log(message);

blockscope
if(true){
    let age=21;
    const city="mumbai";
}
*/



// 
/*
function calculatepercentage(obtain,total){
    return (obtain/total)*100;

}

function checkresult(percentage){
        if (percentage>40){
            return "pass";
        }
        return "fail";
}

const percentage=calculatepercentage(400,600);
console.log("percentage "+ percentage+"%");
console.log("result",checkresult(percentage));
*/


/*
const calculateTotal=(price,quantity)=> price*quantity;
const applydiscount=(total,discount=0)=>{
    return total-(total*discount/100);
};

const total =calculateTotal(1000,3);
const finalamount=applydiscount(total,10);
console.log("total:" ,total);
console.log("final amonut",finalamount);
*/


/*
function add(a,b){
    return a+b;

}

function sub(a,b){
    return a-b;

}

function multiply(a,b){
        return a*b;
}

function divide(a,b){
    return a/b;
}

console.log(sub(10,10));
*/


/*
function even_odd(num){
        if(num%2===0){
            return "even number ";
        }
        else{
            return "odd number";
        }
    
}
console.log(even_odd(3));
*/



/*
function fact(num){
    
let fact=num;

while(num>1){
   fact=fact*(num-1);
   num--;
}
return fact;

}

console.log(fact(8));
*/



/*
function greet(name,callback){
        console.log(`hello ${name}`);
        callback();

}

function greet2(){
    console.log("welcome to javascript");
}

greet("ganesh",greet2);
*/

function addition(a, b, callback) {
    sum=a+b;
    callback(sum);

     
}

function result(sum) {
    console.log(sum);
}

addition(10, 20, result);


