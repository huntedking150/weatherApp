const form = document.getElementById('weather-form');
const citySelect = document.getElementById('city-select');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const city = citySelect.value;
  if (!city) {
    alert('Please select a city');
    return;
  }
  showWeather(city);
});

async function getWeather(city) {
  const api = `https://weather-proxy.freecodecamp.rocks/api/city/${city}`;
  try {
    const response = await fetch(api);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

async function showWeather(city) {
  const weatherData = await getWeather(city);
  //   console.log(weatherData);
  if (!weatherData) {
    alert('Something went wrong, please try again later');
    return;
  }
  const { icon, main } = weatherData['weather'][0];
  const { temp, feels_like, humidity } = weatherData['main'];
  const { speed, gust } = weatherData['wind'];
  const location = weatherData['name'];
  const weatherIconEl = document.getElementById('weather-icon');
  const mainTemperatureEl = document.getElementById('main-temperature');
  const feelsLikeEl = document.getElementById('feels-like');
  const humidityEl = document.getElementById('humidity');
  const windEl = document.getElementById('wind');
  const gustEl = document.getElementById('wind-gust');
  const weatherMainEl = document.getElementById('weather-main');
  const locationEl = document.getElementById('location');

  weatherIconEl.src = icon === undefined ? '' : icon;
  mainTemperatureEl.textContent = temp === undefined ? 'N/A' : `${temp} °C`;
  feelsLikeEl.textContent =
    feels_like === undefined ? 'N/A' : `Feels like: ${feels_like} °C`;
  humidityEl.textContent =
    humidity === undefined ? 'N/A' : `Humidity: ${humidity}%`;
  windEl.textContent = speed === undefined ? 'N/A' : `Wind speed: ${speed} m/s`;
  gustEl.textContent =
    gust === undefined ? 'Wind gust: N/A' : `Wind gust: ${gust} m/s`;
  weatherMainEl.textContent =
    main === undefined ? 'N/A' : `Main weather: ${main}`;
  locationEl.textContent =
    location === undefined ? 'N/A' : `Location: ${location}`;
}

// showWeather('New York');
