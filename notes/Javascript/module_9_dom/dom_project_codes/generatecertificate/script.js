function generatecertificate(){
let name=document.querySelector('#name').value;
let eng=Number(document.querySelector('#eng').value);
let math=Number(document.querySelector('#math').value);
let phy=Number(document.querySelector('#phy').value);


let total=eng+math+phy;

let percentage=(total/300)*100;

let grade="";

if (percentage>=75){
    grade="A";

}
else if(percentage=60){
    grade="B";
}
else if(percentage >=40){
    grade="c";

}
else{
    grade="fail";

}


document.getElementById("gName").innerText=name;
document.getElementById("gEnglish").innerText=eng;
document.getElementById("gMaths").innerText=math;
document.getElementById("gPhysics").innerText=phy;
document.getElementById("gTotal").innerText=total;
document.getElementById("gPercentage").innerText=percentage;
document.getElementById("gGrade").innerText=grade;


document.getElementById("output").style.display = "block";


}




