// Using the provided WeatherAPI key
const apiKey = '69f15c549b6b4a0db74103112260906';
const apiUrl = 'https://api.weatherapi.com/v1/current.json';

// DOM Elements
const locationInput = document.getElementById('locationInput');
const searchButton = document.getElementById('searchButton');
const weatherInfo = document.getElementById('weather-info');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

// Weather Data Elements
const locationElement = document.getElementById('location');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');
const humidityElement = document.getElementById('humidity');
const windSpeedElement = document.getElementById('wind-speed');
const weatherIconElement = document.getElementById('weather-icon');

// Event Listeners
searchButton.addEventListener('click', handleSearch);
locationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

function handleSearch() {
    const location = locationInput.value.trim();
    if (location) {
        fetchWeather(location);
    }
}

async function fetchWeather(location) {
    // Hide previous results/errors and show loading
    weatherInfo.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loadingElement.classList.remove('hidden');

    try {
        const url = `${apiUrl}?key=${apiKey}&q=${encodeURIComponent(location)}&aqi=no`;
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || 'City not found');
        }

        updateUI(data);
    } catch (error) {
        showError(error.message);
    } finally {
        loadingElement.classList.add('hidden');
    }
}

function updateUI(data) {
    // Update elements with API data
    locationElement.textContent = `${data.location.name}, ${data.location.country}`;
    temperatureElement.textContent = `${Math.round(data.current.temp_c)}°C`;
    descriptionElement.textContent = data.current.condition.text;
    humidityElement.textContent = `${data.current.humidity}%`;
    windSpeedElement.textContent = `${data.current.wind_kph} km/h`;
    
    // Set icon and show it
    weatherIconElement.src = `https:${data.current.condition.icon}`;
    weatherIconElement.classList.remove('hidden');

    // Show weather info
    weatherInfo.classList.remove('hidden');
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
}