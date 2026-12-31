let userscore=0;
let computerscore=0;

function play(userchoice){
        const choice=['rock','paper','scissor'];
        const computerchoice=choice[Math.floor(Math.random()*3)];

        let result="";

        if(userchoice===computerchoice){
            result="Draw";

        }
        else if (userchoice==='rock' && computerchoice==='paper'||
                userchoice==='paper' && computerchoice==='rock'||
                userchoice==='scissor' && computerchoice==='paper')
                {
            result="you win ";
            userscore++;



        }
        else{
            result="computer wins";
            computerscore++;
        }

        document.getElementById("result").innerText=result;
        document.getElementById("moves").innerText=`your move ${userchoice} | computer move ${computerchoice}`;
        document.getElementById("userScore").innerText=userscore;
        document.getElementById("computerScore").innerText=computerscore;


}

function resetgame(){
    userscore=0;
    computerscore=0;
    document.getElementById("userScore").innerText=0;
    document.getElementById("computerScore").innerText=0;
    document.getElementById("result").innerText="lets play";
    document.getElementById("moves").innerText="";
 


}



