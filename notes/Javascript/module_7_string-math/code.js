// Strings in JavaScript 



let name = "ganesh";
let city = 'dombivli';
let message = `Hello, ${name}!`;
console.log(name);
console.log(message);


// Important String Properties and Methods 

let text = " JavaScript Programming ";
console.log(text.length);
console.log(text.trim());
console.log(text.toUpperCase());
console.log(text.includes("Script"));
console.log(text.trim().split(" "));
console.log(text.toLowerCase());
console.log(text.charAt(0));
console.log(text.indexOf("Script"));


//Extracting and Replacing Text
console.log(text.slice(0, 4));
console.log(text.replace("Java", "Type"));

// Number Methods and Conversion 

let num=131.2255;

console.log(num.toFixed(2));
console.log(Number("25"));
console.log(Number("abc"));
console.log(Number.isInteger(889));
console.log(Number.isNaN(NaN));

let a = "10";
let b = "20";
console.log(a + b); // "1020"
console.log(Number(a) + Number(b)); // 30
console.log(parseInt("45px")); // 45
console.log(parseFloat("12.75")); // 12.75


let numb=892.2;
console.log(Math.floor(numb));
console.log(Math.ceil(numb));
console.log(Math.round(2));
console.log(Math.trunc(numb));
console.log(Math.pow(numb,2));
console.log(Math.sqrt(numb));
console.log(Math.PI);

let randomNumber = Math.floor(Math.random()*10)+1;

console.log(randomNumber);

//Combining Concepts

function discountcalculator(num){
    if(num>100){
        return num-(num*0.15);
    }
    else{
            return num-(num*0.05);
    }
}

console.log(discountcalculator(350));


function validusername(username){
        username=username.trim();
        if(username.length<3){
            return "username is too short not accepted ";
        }
        else{
            return "username is accepted";
        }
}

console.log(validusername("  ganesh  "))

function circumference(r){
        if (r<0){
            return "please enter the positive number";
        }
        else{
            return Math.round((2*Math.PI*r));

        }

}

console.log(circumference(5));

// practice question 

let nam="asta";
console.log(nam.length);
console.log(nam.toUpperCase());
console.log(nam.toLowerCase());

let count=0;

for (let i =0;i<nam.length;i++){
    if(nam[i]==="a"){
        count++;

    }
    
}
console.log(`letter a is repated : ${count}`);

let reverse="";
for (let j =nam.length-1;j>=0;j--){
    reverse += nam[j];

}
console.log(reverse);

// palindrome 

let name1="nayan";

function checkpalindrome(nam){
    let reverse1="";
        for (let k =nam.length-1;k>=0;k--){
    reverse1 += nam[k];
}
        return reverse1;
}


let rev=(checkpalindrome(name1))

if (name1===rev){
            console.log( "string is palindrome");
        }
        else{
            console.log("string is not palinedrome " );
        }

// count the number of words in sentence 

let sentence="hello guys this is ganesh and nice to meet you ";
console.log(sentence.length);
let count_words=0;
for(i in sentence){
    if(sentence[i]===" "){
    
        count_words ++;
    }

}
console.log(`number of words in a sentence is :${count_words}`);

let code_name="  pirates   ";
console.log(code_name.trim());

let new_sentence="ramesh is good boy, ramesh is smart boy";
// replace the word ramesh to I'm


console.log(new_sentence.replaceAll("ramesh","I'm"));

let num_string="56";

Number(num_string);
console.log(Math.pow(num_string,2));



console.log(Math.max(10,566,85,2));
console.log(Math.min(10,566,85,2));



