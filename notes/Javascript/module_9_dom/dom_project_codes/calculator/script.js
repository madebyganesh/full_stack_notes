let num1=document.querySelector('#num1');
let num2=document.querySelector('#num2');
let result=document.querySelector('#result');


// button

let addbtn=document.querySelector('#add');
let subbtn=document.querySelector('#sub');
let mulbtn=document.querySelector('#multiply');
let divbtn=document.querySelector('#divide');

// event listner

addbtn.addEventListener('click',()=>{
    let res=Number(num1.value)+Number(num2.value);
    result.innerText=res;

});


subbtn.addEventListener('click',()=>{
    let res=Number(num1.value)-Number(num2.value);
    result.innerText=res;

});

mulbtn.addEventListener('click',()=>{
    let res=Number(num1.value)*Number(num2.value);
    result.innerText=res;

});

divbtn.addEventListener('click',()=>{
    let res=Number(num1.value)/Number(num2.value);
    result.innerText=res;

});





