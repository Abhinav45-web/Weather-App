const apiKey = "df9af21d5cf761723eb3f8ffe97075b6"; // Replace with your OpenWeather API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const currentLocationBtn = document.getElementById("currentLocationBtn");
const weatherAnimation = document.getElementById("weatherAnimation");

// Event listeners
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if(city) getWeather(city);
});

currentLocationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
        }, () => alert("Location access denied"));
    } else alert("Geolocation not supported");
});

// Fetch weather
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

async function getWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

async function fetchWeather(url) {
    try {
        const res = await fetch(url);
        if(!res.ok) throw new Error("City not found");
        const data = await res.json();
        displayWeather(data);
    } catch(err) {
        weatherInfo.innerHTML = `<p>${err.message}</p>`;
        weatherAnimation.innerHTML = "";
        document.body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
    }
}

function displayWeather(data) {
    const { name, main, weather, wind } = data;
    const weatherMain = weather[0].main.toLowerCase();

    // Reset animation
    weatherAnimation.innerHTML = "";

    // Set background & animation
    if(weatherMain.includes("cloud")) {
        document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
        addClouds();
    }
    else if(weatherMain.includes("rain") || weatherMain.includes("drizzle")) {
        document.body.style.background = "linear-gradient(to right, #4e54c8, #8f94fb)";
        addClouds();
        addRain();
    }
    else if(weatherMain.includes("clear")) {
        document.body.style.background = "linear-gradient(to right, #f6d365, #fda085)";
        addSun();
    }
    else if(weatherMain.includes("snow")) {
        document.body.style.background = "linear-gradient(to right, #e0eafc, #cfdef3)";
        addSnow();
    }
    else if(weatherMain.includes("thunder")) {
        document.body.style.background = "linear-gradient(to right, #141e30, #243b55)";
        addClouds();
        addRain();
    }
    else {
        document.body.style.background = "linear-gradient(to right, #6ad4c1ff, #ACB6E5)";
    }

    weatherInfo.innerHTML = `
        <h2>${name}</h2>
        <p>Temperature: ${main.temp}°C</p>
        <p>Weather: ${weather[0].description}</p>
        <p>Humidity: ${main.humidity}%</p>
        <p>Wind: ${wind.speed} m/s</p>
    `;
}

// Animations functions
function addSun() {
    const sun = document.createElement("div");
    sun.classList.add("sun");
    weatherAnimation.appendChild(sun);
}

function addClouds() {
    for(let i=0; i<3; i++){
        const cloud = document.createElement("div");
        cloud.classList.add("cloud");
        cloud.style.top = `${Math.random()*50}px`;
        cloud.style.animationDelay = `${i*2}s`;
        weatherAnimation.appendChild(cloud);
    }
}

function addRain() {
    for(let i=0; i<30; i++){
        const drop = document.createElement("div");
        drop.classList.add("raindrop");
        drop.style.left = `${Math.random()*100}%`;
        drop.style.animationDelay = `${Math.random()*1}s`;
        weatherAnimation.appendChild(drop);
    }
}

function addSnow() {
    for(let i=0; i<20; i++){
        const snow = document.createElement("div");
        snow.classList.add("snowflake");
        snow.style.left = `${Math.random()*100}%`;
        snow.style.animationDuration = `${2 + Math.random()*2}s`;
        weatherAnimation.appendChild(snow);
    }
}
