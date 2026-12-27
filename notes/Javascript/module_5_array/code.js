
/*
creating and accesing the array



data[1]=23; // update

let arrs = ["apple","banana","orange"];
let num=[12,54,9];
let data=["ganesh",21,true];
let item=[];
console.log(arrs);
*/





/*
push()-- add value at the end 

num.push(22);

pop() --> remove from end 
data.pop();

unshift() --> add at the begining 
arrs.unshift("dragonfruit");

shift()--> remove from begining 
num.shift();
console.log(arrs,num,data);

*/





/*
slice () 

let num=[10,20,30,40,50];
let result=num.slice(1,2);
console.log(result);
*/

/*
 // splice()

let num =[10, 20, 30, 40, 50];

num.splice(1, 1); // delete karega 


console.log(num);

num.splice(1,0,20) // add karega 

console.log(num);

num.splice(1,1,25) // replace karega 

console.log(num);


*/


/*
// looping through array


// for loop

let num =[10,20,30,40,50];
let nums=[11,22,33,44,55]
for (let i =0;i<num.length;i++){
    console.log(num[i]);
}

// for of loop

for(i of num){
    console.log(i);
}

// for each loop 

nums.forEach((num1,index1)=> {
    console.log(index1,num1);


});

// map ()

let result=nums.map( (i)=>{
    return i*2;

}
);
console.log(result);

// while

let fruits = ["Apple", "Banana", "Mango"];

let j = 0;

while (j < fruits.length) {
    console.log(fruits[j]);
    j++;
}

*/






/*

// filter 

let result1=num.filter((i)=>{
    return i>20;
});
console.log(result1);

//find 

let result2=nums.find((i)=>{
    return i<50;

})

console.log(result2);


//reduce sare element ko ek single data me convert karta hai  

let numbers = [10, 20, 30, 40];

let result3 = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(result3);


//include check karta hai ki element present hai ki nhi

console.log(num.includes(50));

// indexof 

console.log(num.indexOf(20));   // 1 means avaliable
console.log(num.indexOf(212));    // -1 not avaliable

// findindex cond match karne wale 1st element ka index return karega 


let result4=numbers.findIndex((i)=>{
    return i<30;
});

console.log(result4);

// some ek bhi cond match karega tho true  

let result5=num.some((i)=>{
    return i>20;
});

console.log(result5);


// every sare cond match karega tho true

let result6=num.every((i)=>{
    return i%10===0;
});

console.log(result6);

// join array ko strin me convert karta hai 

let result7 = num.join("-");
console.log(result7);

// sort ascending
let result8=num.sort((a,b)=> a-b);
console.log(result8);

// sort descending

let result9=num.sort((a,b)=> b-a);
console.log(result9);

// sort alphabetical

console.log(fruits.sort());

*/


// practice question 

/*

let fruits=["apple","mango","banana","grapes","orange"];

fruits.push("gauva");
fruits.pop();

console.log(fruits);

let num=[1,2,3,4,5,6,7,8,9,10];

let result=num.filter((i)=>{
        return i%2===0;


}
);

console.log(result);


let num1=[100,250,500,1000];
let result1=num1.map((i)=>{
    return i*2;
});

console.log(result1);

let num2=[45,12,90,32,7];
let result2_1=num2.sort((a,b)=>a-b);
console.log(result2_1);
let result2_2=num2.sort((a,b)=>b-a);
console.log(result2_2);


let num3=[5,12,18,3,25,8]
let result3=num3.filter((i)=>{
        return i>10;
}
)
.map((i)=> i*2);

console.log(result3);

*/