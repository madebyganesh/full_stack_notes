
let joke = document.getElementById("joke");
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {

    joke.innerText = "Loading...";

    fetch("https://v2.jokeapi.dev/joke/Any?safe-mode")

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        if(data.type === "single") {
            joke.innerText = data.joke;
        }
        else {
            joke.innerText = data.setup + "\n" + data.delivery;
        }

    })

    .catch(function(error) {
        console.log(error);
        joke.innerText = "Something went wrong!";
    });

});
