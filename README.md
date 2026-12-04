# 101527648 COMP 3123 Lab Test 2

**Student:** Rasul Dadashbayli  
**App:** Weather App

This simple React app lets a user search for a city and see the current weather and a five-day forecast. It displays temperature, weather condition, humidity, and wind speed. The °C and °F buttons change the temperature units.

## API

The app uses the free [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to search for cities and the [Open-Meteo Forecast API](https://open-meteo.com/en/docs) to get weather data. An API key is not needed.

## Run the app

Install Node.js, then open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Open the local web address printed in the terminal. Enter a city name and press Search.

## React features used

- `useState` stores the city, search text, weather, errors, and temperature units.
- `useEffect` loads weather when the selected city changes.
- RxJS `from()` creates an Observable for the weather request.
- `fetch` gets data from the weather API.
- `WeatherIcon` receives the weather code as a prop.

## Assumptions

- The first city returned by the geocoding API is selected.
- Weather temperatures from the API are in Celsius. The Fahrenheit option converts them for display.
- Open-Meteo returns local times for the forecast based on the city's coordinates.

## Android Studio

Capacitor is included so the app can run in an Android emulator. The Android Studio project is in the `android` folder. Run these commands in the project folder:

```bash
npm install
npm run android:sync
npm run android:open
```

After Gradle finishes syncing in Android Studio, choose an emulator and press Run. If you change the React code later, run `npm run android:sync` before running it again.

`npm run android:add` is only needed once if you are creating a new Android project and the `android` folder does not exist.

## Screenshots

Add a screenshot of the app here before publishing the repository. Include the app screenshot and Postman response screenshots for both API endpoints in the single submission screenshots document.

## GitHub and hosting

Repository: _Add your GitHub repository URL here._  
Hosted app: _Add your deployed app URL here._

For Vercel, import the repository, use `npm run build` as the build command, and `dist` as the output directory.

## Academic integrity

AI assistance was used to prepare parts of this project. Review the code and follow the course instructions for disclosing and explaining any assistance before submitting.
