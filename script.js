

/*
let num1=10;
let num2=99;


for(let i=num1;i<=num2;i++){
    let isprime=true;
    if(i<=1){
        isprime=false;

    }
    else{
        for(let j=2;j*j<=i;j++){
            if(i%j===0){
                isprime=false;
            }
        }
    }
    if(isprime){
        console.log(i);
    }

    }

let num=[100,12,552,65,77];

let new_arr=num.sort((a,b)=>a-b);
console.log(new_arr[new_arr.length-2]);

let num=121512414;
let count=0;
let digit=0;

console.log(countrepeatnumber(1))
function countrepeatnumber(n){
   while(num>0){
        digit=num%10;
        num=parseInt(num/10);
        if(digit===n){
            count++;
        }
       
} 
        return count;
}

let num=1634;
let copy=num;
let digit=0;
let check=0;
let count=0;
while(num>0){
    digit=num%10;
    num=parseInt(num/10);
    count++;
    check += Math.pow(digit,4);

}
if(copy===check){
    console.log('number is armstrong')
}
else{
    console.log("number is  not armstrong");
}

function greets(name1,callback){
        console.log("hello "+name1);
        callback();
}

function saybye(){
    console.log("goodbye!");

}

greets("ganesh",saybye);


*/

