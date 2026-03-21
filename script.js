const apiKey = 'd280881ca51e8ef6c5c9675608ae8499';
const cityInput = document.getElementById('search');
const cityElem = document.getElementById('city');
const tempElem = document.getElementById('temperature');
const conditionElem = document.getElementById('condition');
const humidityElem = document.getElementById('humidity');
const windElem = document.getElementById('wind');
const visibilityElem = document.getElementById('visibility');

async function fetchWeather(city = 'Addis Ababa') {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();
        
        cityElem.textContent = data.name.toUpperCase();
        tempElem.textContent = `${Math.round(data.main.temp)}°`;
        conditionElem.textContent = data.weather[0].description;
        humidityElem.textContent = `${data.main.humidity}%`;
        windElem.textContent = `${data.wind.speed} km/h`;
        visibilityElem.textContent = `${data.visibility / 1000} km`;

    } catch (error) {
        alert('City not found!');
        console.error(error);
    }
}

// Search city when user presses Enter
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather(cityInput.value);
        cityInput.value = '';
    }
});

// Load default city
fetchWeather();