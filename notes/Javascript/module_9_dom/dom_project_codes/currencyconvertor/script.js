
const apiurl = "https://api.exchangerate-api.com/v4/latest/USD";

let rates = {};

let fromSelect = document.getElementById("from");
let toSelect = document.getElementById("to");
let result = document.getElementById("result");

fetch(apiurl)
.then(res => res.json())
.then(data => {

    rates = data.rates;

    loadCurrencies();

})
.catch(() => {

    result.innerText = "Error loading exchange rates";

});

function loadCurrencies() {

    for (let currency in rates) {

        let option1 = document.createElement("option");

        option1.value = currency;
        option1.text = currency;

        let option2 = option1.cloneNode(true);

        fromSelect.add(option1);
        toSelect.add(option2);

    }

    fromSelect.value = "USD";
    toSelect.value = "INR";

}

function convert() {

    const amount = Number(
        document.getElementById("amount").value
    );

    const from = fromSelect.value;
    const to = toSelect.value;

    if (!amount || amount <= 0) {
        result.innerText = "Enter valid amount";
        return;
    }

    const convertamount =
        (amount / rates[from]) * rates[to];

    result.innerText =
        `${amount} ${from} = ${convertamount.toFixed(2)} ${to}`;

}

let btn = document.getElementById("convert");

btn.addEventListener("click", convert);