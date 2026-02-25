const btn = document.getElementById('get-weather-btn');
const btnText = btn.querySelector('.btn-text');
const btnLoader = btn.querySelector('.btn-loader');
const weatherDisplay = document.getElementById('weather-display');

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

async function showWeather(city) {
  // Loading state
  btn.classList.add('loading');
  btn.disabled = true;
  btnLoader.hidden = false;

  const data = await getWeather(city);

  // Reset loading state
  btn.classList.remove('loading');
  btn.disabled = false;
  btnLoader.hidden = true;

  if (!data || !data.main) {
    alert('Something went wrong, please try again later.');
    return;
  }

  // Populate fields
  const icon = document.getElementById('weather-icon');
  icon.setAttribute('src', data.weather?.[0]?.icon !== undefined ? data.weather[0].icon : 'N/A');
  icon.setAttribute('alt', data.weather?.[0]?.description ?? 'Weather icon');

  document.getElementById('location').innerHTML =
    data.name !== undefined ? data.name : 'N/A';

  document.getElementById('weather-main').innerHTML =
    data.weather?.[0]?.main !== undefined ? data.weather[0].main : 'N/A';

  document.getElementById('main-temperature').innerHTML =
    data.main?.temp !== undefined ? data.main.temp : 'N/A';

  document.getElementById('feels-like').innerHTML =
    data.main?.feels_like !== undefined ? data.main.feels_like : 'N/A';

  document.getElementById('humidity').innerHTML =
    data.main?.humidity !== undefined ? data.main.humidity : 'N/A';

  document.getElementById('wind').innerHTML =
    data.wind?.speed !== undefined ? data.wind.speed : 'N/A';

  document.getElementById('wind-gust').innerHTML =
    data.wind?.gust !== undefined ? data.wind.gust : 'N/A';

  // Reveal card with animation
  weatherDisplay.hidden = false;
  weatherDisplay.style.animation = 'none';
  weatherDisplay.offsetHeight; // reflow to retrigger
  weatherDisplay.style.animation = '';
}

btn.addEventListener('click', () => {
  const city = document.getElementById('city-select').value;
  if (!city) return;
  showWeather(city);
});