const form = document.querySelector("#search-form");
const input = document.querySelector("#city");
const button = form.querySelector("button");
const statusEl = document.querySelector("#status");
const result = document.querySelector("#result");

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

async function getWeather(city) {
  // 1. City name -> coordinates
  const geo = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  if (!geo.results) return null; // no such city
  const place = geo.results[0];

  // 2. Coordinates -> current weather
  const forecast = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`
  );
  return { place, current: forecast.current };
}

function render({ place, current }) {
  document.querySelector("#place").textContent = `${place.name}, ${place.country}`;
  document.querySelector("#temp").textContent = `${current.temperature_2m}°C`;
  document.querySelector("#details").textContent =
    `Humidity ${current.relative_humidity_2m}% · Wind ${current.wind_speed_10m} km/h`;
  document.querySelector("#updated").textContent =
    `Updated ${current.time.slice(11)} local time`;
  result.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = input.value.trim();
  if (!city) {
    statusEl.textContent = "Enter a city name.";
    return;
  }

  button.disabled = true;
  result.hidden = true;
  statusEl.textContent = "Loading…";

  try {
    const data = await getWeather(city);
    if (data) {
      render(data);
      statusEl.textContent = "";
    } else {
      statusEl.textContent = "No city found. Check the spelling.";
    }
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Couldn't get the weather. Try again.";
  } finally {
    button.disabled = false;
  }
});