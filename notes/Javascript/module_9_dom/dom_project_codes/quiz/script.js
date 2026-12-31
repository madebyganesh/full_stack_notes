
let questions = [];
let currentQuestion = 0;
let score = 0;



fetch("question.json")
.then(function(response) {
    return response.json();
})
.then(function(data) {

    questions = data.questions;

    console.log(questions);

    showQuestion();

})
.catch(function(error) {
    console.log("Error:", error);
});


let startBtn = document.getElementById("start");

startBtn.addEventListener("click", function() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("quiz").style.display = "block";

    showQuestion();

});


function showQuestion() {

    let questionElement = document.getElementById("question");

    let optionElement = document.getElementById("options");

    questionElement.innerText =
        questions[currentQuestion].question;

    optionElement.innerHTML = "";

    document.getElementById("result").innerText = "";

    document.getElementById("nextBtn").disabled = true;

    for (let key in questions[currentQuestion].options) {

        let button = document.createElement("button");

        button.innerText =
            key + ". " + questions[currentQuestion].options[key];

        button.onclick = function() {
            checkAnswer(key);
        };

        optionElement.appendChild(button);
    }
}



function checkAnswer(selectedAnswer) {

    let correctAnswer =
        questions[currentQuestion].correct_answer;

    let result = document.getElementById("result");

    if (selectedAnswer === correctAnswer) {

        result.innerText = "Correct Answer!";
        score++;

    } else {

        result.innerText = "Wrong Answer!";

    }

    document.getElementById("score").innerText =
        "Score: " + score;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    document.getElementById("nextBtn").disabled = false;
}



function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }
}



function showResult() {

    document.getElementById("question").innerText =
        "Quiz Completed!";

    document.getElementById("options").innerHTML = "";

    document.getElementById("result").innerText =
        "Your final score is " + score + "/" + questions.length;

    document.getElementById("nextBtn").style.display = "none";

}


