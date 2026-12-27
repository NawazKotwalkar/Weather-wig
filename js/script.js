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
const historyList = document.querySelector("#history");
const TEN_MINUTES = 10 * 60 * 1000;

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage blocked or full: the app still works
  }
}

async function getCachedWeather(city) {
  const key = `weather:${city.toLowerCase()}`;
  const saved = load(key, null);
  if (saved && Date.now() - saved.savedAt < TEN_MINUTES) return saved.data;

  const data = await getWeather(city);
  if (data) save(key, { savedAt: Date.now(), data });
  return data;
}

function showHistory() {
  historyList.replaceChildren();
  for (const city of load("history", [])) {
    const item = document.createElement("li");
    const chip = document.createElement("button");
    chip.textContent = city;
    chip.addEventListener("click", () => {
      input.value = city;
      form.requestSubmit();
    });
    item.append(chip);
    historyList.append(item);
  }
}

function addToHistory(city) {
  const others = load("history", []).filter(
    (c) => c.toLowerCase() !== city.toLowerCase()
  );
  save("history", [city, ...others].slice(0, 5));
  showHistory();
}

showHistory();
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
    const data = await getCachedWeather(city);   // was getWeather
    if (data) {
    render(data);
    addToHistory(city);                        // was missing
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
document.querySelector("#clear-history").addEventListener("click", () => {
  // remove the saved "history" key
  localStorage.removeItem("history");
  // redraw the list
  showHistory();
});