// 
let age=245;
if (age>18 && age<100) {
    console.log("eligible to vote ");
}
else if (age<18 && age>0){
    console.log("not eligible to vote ")
}

else {
    console.log("please enter the valid detail ")
}

// traffic light 


// student marksheet based on marks and grade 
// switch case calculator 

// switch case traffic light 
// trenary traffic light

let light="pink"
ans=(light==="green")?console.log("go"):(light==="yellow")?console.log("wait"):(light==="red")?console.log("stop"):console.log("invalid detail ")

// ternary pass fail and grades

let grade=35;
result=(grade>=35)?"pass":"fail";
console.log(result);



let day=4;
 
switch(day){
    case 1:
        console.log("monday");
        break
    case 2:
        console.log("tuesday");
        break
    case 3:
            console.log("wednesday");
            break
    case 4:
        console.log("thursday");
        break
    case 5:
        console.log("friday");
        break
    case 6:
        console.log("saturday");
        break
    case 7 :
        console.log("sunday");
        break
    default:
        console.log("please enter the number between 1 to 7 ");

}
    