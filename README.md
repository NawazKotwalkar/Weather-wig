# Weather Wig

Search a place and see its current weather. Built with plain HTML, CSS and JavaScript using the Open-Meteo API.

> **Demo project:** built for learning and updated frequently.

## Demo

<p align="center">
  <img width="250" alt="Weather app screenshot 1" src="https://github.com/user-attachments/assets/b8ca2516-3a49-43df-a17d-3d2affdd9916">
  <img width="250" alt="Weather app screenshot 2" src="https://github.com/user-attachments/assets/801c3a0f-0e7e-4b60-89c9-5c3b69197790">
</p>
<p align="center">
  <img width="250" alt="Weather app screenshot 3" src="https://github.com/user-attachments/assets/7964ccb8-05c6-4a4a-9121-bfaa2da08614">
  <img width="250" alt="Weather app screenshot 4" src="https://github.com/user-attachments/assets/520a7f75-fbd8-4422-b43d-d1c295b270ec">
</p>

## Features

- Search weather by city name
- Current temperature, humidity and wind speed
- Local time of the weather reading
- Last five searches, with a Clear History button
- Results cached in the browser for 10 minutes
- Loading, not-found and error messages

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

- Show the matched city name in search history
- Handle places with no country name
- Prevent overlapping searches
- Publish a live demo

## Credits

Weather data by [Open-Meteo](https://open-meteo.com).
