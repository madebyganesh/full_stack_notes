// Selecting HTML elements

let cityInput = document.getElementById("cityInput");
let searchButton = document.getElementById("search");
let useMyLocationButton = document.getElementById("useMyLocation");
let clearButton = document.getElementById("clearHistory");

let weatherResult = document.getElementById("weatherResult");
let recentSearch = document.getElementById("recentSearch");
let message = document.getElementById("message");

let recent = [];

// Recent search container

let historyList = document.createElement("div");
historyList.id = "historyList";
recentSearch.appendChild(historyList);


// Weather condition function

function getWeatherCondition(code) {

    if (code === 0) return ["☀️", "Clear Sky"];

    if ([1, 2, 3].includes(code))
        return ["⛅", "Partly Cloudy"];

    if ([45, 48].includes(code))
        return ["🌫️", "Foggy"];

    if ([51, 53, 55, 56, 57].includes(code))
        return ["🌦️", "Drizzle"];

    if ([61, 63, 65, 66, 67].includes(code))
        return ["🌧️", "Rainy"];

    if ([71, 73, 75, 77].includes(code))
        return ["❄️", "Snowy"];

    if ([80, 81, 82].includes(code))
        return ["🌧️", "Rain Showers"];

    if ([85, 86].includes(code))
        return ["🌨️", "Snow Showers"];

    if ([95, 96, 99].includes(code))
        return ["⛈️", "Thunderstorm"];

    return ["🌤️", "Unknown Weather"];
}


// Geocoding API

async function getCityCoordinates(city) {

    let geoUrl =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    let response = await fetch(geoUrl);

    if (!response.ok) {
        throw new Error("Unable to search city");
    }

    let data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found!");
    }

    return data.results[0];
}


// Weather API

async function getWeather(latitude, longitude, cityName) {

    let weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

    let response = await fetch(weatherUrl);

    if (!response.ok) {
        throw new Error("Weather data unavailable");
    }

    let data = await response.json();

    displayWeather(data, cityName);
}


// Display weather

function displayWeather(data, cityName) {

    let current = data.current;

    let weather = getWeatherCondition(current.weather_code);

    weatherResult.innerHTML = "";

    let card = document.createElement("div");
    card.className = "weatherCard";

    let cityHeading = document.createElement("h2");
    cityHeading.textContent = `📍 ${cityName}`;

    let icon = document.createElement("div");
    icon.className = "weatherIcon";
    icon.textContent = weather[0];

    let condition = document.createElement("h3");
    condition.textContent = weather[1];

    let temperature = document.createElement("h1");
    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;

    let feelsLike = document.createElement("p");
    feelsLike.textContent =
        `Feels like ${current.apparent_temperature}°C`;

    let details = document.createElement("div");
    details.className = "weatherDetails";

    details.innerHTML = `
        <div class="detailBox">
            <span>💧</span>
            <h3>${current.relative_humidity_2m}%</h3>
            <p>Humidity</p>
        </div>

        <div class="detailBox">
            <span>💨</span>
            <h3>${current.wind_speed_10m} km/h</h3>
            <p>Wind Speed</p>
        </div>
    `;

    card.append(
        cityHeading,
        icon,
        condition,
        temperature,
        feelsLike,
        details
    );

    weatherResult.appendChild(card);
}


// Recent search function

function addRecentSearch(city) {

    recent = recent.filter(
        item => item.toLowerCase() !== city.toLowerCase()
    );

    recent.unshift(city);

    recent = recent.slice(0, 6);

    showRecentSearch();
}


// Display recent searches

function showRecentSearch() {

    historyList.innerHTML = "";

    recent.forEach(city => {

        let button = document.createElement("button");

        button.textContent = city;
        button.className = "recentButton";

        button.addEventListener("click", () => {
            searchCity(city);
        });

        historyList.appendChild(button);

    });

}


// Main search function

async function searchCity(city) {

    if (city.trim() === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    try {

        message.textContent = "Searching weather...";
        weatherResult.innerHTML = "";

        let cityData = await getCityCoordinates(city);

        let cityName = `${cityData.name}, ${cityData.country}`;

        await getWeather(
            cityData.latitude,
            cityData.longitude,
            cityName
        );

        addRecentSearch(cityName);

        message.textContent = "";

    }

    catch (error) {

        message.textContent = error.message;
        weatherResult.innerHTML = "";

    }

}


// Search button

searchButton.addEventListener("click", () => {

    searchCity(cityInput.value);

});


// Enter key search

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchCity(cityInput.value);
    }

});


// Use my location

useMyLocationButton.addEventListener("click", () => {

    if (!navigator.geolocation) {
        message.textContent = "Geolocation is not supported!";
        return;
    }

    message.textContent = "Getting your location...";
    weatherResult.innerHTML = "";

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            try {

                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                await getWeather(
                    latitude,
                    longitude,
                    "Your Current Location"
                );

                message.textContent = "";

            }

            catch (error) {

                message.textContent = error.message;

            }

        },

        () => {

            message.textContent =
                "Location permission denied or unavailable.";

        }

    );

});


// Clear recent searches

clearButton.addEventListener("click", () => {

    recent = [];

    showRecentSearch();

    message.textContent = "Search history cleared!";

});