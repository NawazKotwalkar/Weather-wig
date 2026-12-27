# Weather App

A small web app that shows the current weather for any city, built with plain HTML, CSS and JavaScript.

> **Demo project:** built for learning and updated frequently.

## Features

- Search weather by city name
- Temperature, humidity and wind speed
- Last five searches, with a clear button
- Results cached in the browser for 10 minutes
- Messages for loading, unknown city and request errors

## Tech Stack

- HTML, CSS, JavaScript
- [Open-Meteo API](https://open-meteo.com) for weather and geocoding
- `localStorage` for history and cache

## Run Locally

```bash
git clone https://github.com/NawazKotwalkar/Weather-api.git
cd Weather-api
```

Open the folder in VS Code and start `index.html` with the Live Server extension. No API key is needed.

## Project Structure

```
Weather-api/
├── css/style.css
├── js/script.js
├── index.html
└── README.md
```

## Planned

- Handle places with no country name
- Prevent overlapping searches
- Publish a live demo

## Credits

Weather data by [Open-Meteo](https://open-meteo.com).
