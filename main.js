const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "5b285f69cd1a43e5ac205204260807";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value;
    if (city) {
        try {
            const data = await getWeatherData(city);
            displayWeatherInfo(data);
        }
        catch (error) {
            console.log(error);
        }
    }
    else {
        displayError("Please enter a city");
    }

});

async function getWeatherData(city) {
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Could not get city")
    }
    // console.log(response);
    return await response.json();
}

function displayWeatherInfo(data) {
    const city = data.location.name;
    const country = data.location.country;

    const temp = data.current.temp_c;
    const humidity = data.current.humidity;
    const description = data.current.condition.text;
    const icon = data.current.condition.icon;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherIcon = document.createElement("img");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${temp}°c`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherIcon.src = `https:${icon}`;
    weatherIcon.alt = description;

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherIcon.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherIcon);
}

function getWeatherEmoji(data) {

}

function displayError(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}



