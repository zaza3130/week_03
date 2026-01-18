const apiKey = "90da84e35d073bfba0490d1b3a48e829";
const city = "Tampere,FI";

const tempEl = document.getElementById("temp");
const descEl = document.getElementById("description");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");
const iconEl = document.getElementById("weather-icon");
const updatedEl = document.getElementById("updated-time");

function getWeather() {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Weather data not available");
            }
            return response.json();
        })
        .then(data => {
            updateUI(data);
        })
        .catch(error => {
            console.error(error);
        });
}

function updateUI(data) {
    tempEl.textContent = Math.round(data.main.temp);
    descEl.textContent = data.weather[0].description;
    windEl.textContent = data.wind.speed;
    humidityEl.textContent = data.main.humidity;

    updateIcon(data.weather[0].main);

    updatedEl.textContent = new Date().toLocaleTimeString();
}

function updateIcon(weatherMain) {
    let icon = "clear.png";

    switch (weatherMain) {
        case "Clouds":
            icon = "clouds.png";
            break;
        case "Rain":
            icon = "rain.png";
            break;
        case "Snow":
            icon = "snow.png";
            break;
        case "Thunderstorm":
            icon = "thunder.png";
            break;
    }

    iconEl.src = `images/${icon}`;
}

getWeather();
setInterval(getWeather, 600000); // обновление каждые 10 минут
