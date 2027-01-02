
let answers = {
    question1: 'DOM HTML ya XML document ka object-based representation hai, jo tree structure mein hota hai. Iski madad se JavaScript page ka content, structure aur style padh aur badal sakti hai.',

    question2: 'Nahi. HTML aapka likha hua markup hai, jabki DOM browser ka us markup se banaya hua live model hai. Browser galtiyan theek kar sakta hai (jaise missing <tbody> add karna), aur JavaScript ke changes DOM mein dikhte hain, original HTML file mein nahi.',

    question3: 'Tree ka har hissa ek node hai: document, element (<div>), text, comment, waghera. Nodes ke beech parent, child aur sibling ka rishta hota hai.',

    question4: 'Common methods getElementById(), querySelector() aur querySelectorAll() hain.',

    question5: 'innerHTML string ko HTML ki tarah parse karta hai, jabki textContent use sirf plain text maanta hai. User ka input innerHTML mein daalne se XSS attack ho sakta hai, isliye wahan textContent use karein.',

    question6: 'Bubbling mein event target element se upar uske parents tak jaata hai. Delegation mein isi ka fayda uthakar har child ke bajaye parent par ek hi listener lagate hain.',

    question7: 'Reflow mein browser elements ki size aur position dobara calculate karta hai. Repaint mein pixels dobara draw hote hain, jaise color badalne par. Baar-baar reflow se page slow ho sakta hai, isliye DOM changes ko batch mein karna behtar hai.',

    question8: 'Yeh memory mein rakha UI ka halka JavaScript representation hai, jise React jaisi libraries use karti hain. Woh purane aur naye version ko compare karke asli DOM mein sirf zaroori changes karti hain.'
};

let button;
let questionDiv;
let answerElement = document.createElement('p');
answerElement.classList.add('answer');

let previousQuestion;
let previousButton;

function giveanswer(questionId, buttonId) {

    button = document.getElementById(buttonId);
    questionDiv = document.getElementById(questionId);

    if (button.textContent === '+') {

        if (previousQuestion) {
            previousButton.textContent = '+';
            answerElement.remove();
        }

        answerElement.textContent = answers[questionId];

        button.textContent = '-';

        questionDiv.appendChild(answerElement);

        previousQuestion = questionDiv;
        previousButton = button;

    } else {

        button.textContent = '+';

        answerElement.remove();

        previousQuestion = null;
        previousButton = null;
    }
}


for (let i = 1; i <= 8; i++) {

    let questionId = 'question' + i;
    let buttonId = 'toggle' + i;

    document.getElementById(buttonId).addEventListener('click', function() {
        giveanswer(questionId, buttonId);
    });

}
