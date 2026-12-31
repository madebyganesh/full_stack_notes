function rollDice(){
     const roll=[1,2,3,4,5,6];
     let dice=roll[Math.floor(Math.random()*6)];
     console.log(dice);

     document.getElementById("result").innerText="you got" + " "+dice;


}

function toggleTheme() {
    document.body.classList.toggle("light");

    const btn = document.getElementById("themeBtn");

    if (document.body.classList.contains("light")) {
        btn.innerText = "🌙 Dark Mode";
    } else {
        btn.innerText = "☀️ Light Mode";
    }
}