# Weather App

Search a place and see its current weather. Built with plain HTML, CSS and JavaScript using the Open-Meteo API.

> **Demo project:** built for learning and updated frequently.

## Demo

| Full city name | Short input: `bbx` | Partial name: `ind` |
|:---:|:---:|:---:|
| <img width="497" height="862" alt="image" src="https://github.com/user-attachments/assets/b8ca2516-3a49-43df-a17d-3d2affdd9916" /> |
| <img width="497" height="861" alt="image" src="https://github.com/user-attachments/assets/801c3a0f-0e7e-4b60-89c9-5c3b69197790" /> | 
| <img width="497" height="861" alt="image" src="https://github.com/user-attachments/assets/7964ccb8-05c6-4a4a-9121-bfaa2da08614" /> |
| <img width="497" height="863" alt="image" src="https://github.com/user-attachments/assets/520a7f75-fbd8-4422-b43d-d1c295b270ec" /> |


## Features

- Current temperature, humidity and wind speed
- Local time of the weather reading
- Last five searches, with a Clear History button
- 10-minute browser cache
- Loading, not-found and error messages

## Tech Stack

HTML, CSS, JavaScript, `localStorage` and the [Open-Meteo API](https://open-meteo.com)

## Run Locally

```bash
git clone https://github.com/NawazKotwalkar/Weather-api.git
```

Open the folder in VS Code and start `index.html` with Live Server. No API key is needed.

## Planned

- Show the matched city name in search history
- Handle places with no country name
- Prevent overlapping searches
- Publish a live demo
