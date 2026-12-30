let enterbth = document.getElementById("enter");
let exitbtn = document.getElementById("exit");
let h1 = document.getElementById("main");
let container = document.getElementById("container");

let greet = document.createElement("p");

enterbth.addEventListener("click", function() {
    greet.innerText = "Guys, welcome my friend Krishna! ❤️";
    h1.innerText = "Welcome to my home! Give a big round of applause to Krishna!";

    greet.style.backgroundColor = "lightgreen";
    h1.style.backgroundColor = "lightblue";

    greet.style.padding = "15px";
    greet.style.borderRadius = "10px";

    h1.style.padding = "15px";
    h1.style.borderRadius = "10px";

    container.appendChild(greet);
    greet.style.color = "#166534";
    h1.style.color = "#1e3a8a";

});

exitbtn.addEventListener("click", function() {
    greet.innerText = "Krishna, tumhare aane se ghar mein raunak aa gayi! ❤️ Jaldi dobara aana mere bhai!";
    h1.innerText = "A beautiful goodbye to Krishna! ❤️";

    
    greet.style.padding = "15px";
    greet.style.borderRadius = "10px";

    h1.style.padding = "15px";
    h1.style.borderRadius = "10px";

    greet.style.backgroundColor = "lightyellow";
    greet.style.color = "#333333";

    h1.style.backgroundColor = "lightpink";
    h1.style.color = "#333333";
});

