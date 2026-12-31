function rollDice(){
     const roll=[1,2,3,4,5,6];
     let dice=roll[Math.floor(Math.random()*6)];
     console.log(dice);

     document.getElementById("result").innerText="you got" + " "+dice;


}