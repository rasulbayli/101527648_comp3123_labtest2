import { useEffect, useState } from 'react';
import { from } from 'rxjs';
import WeatherIcon from './WeatherIcon.jsx';

function App() {
  const [city, setCity] = useState({ name: 'Toronto', latitude: 43.65, longitude: -79.38 });
  const [search, setSearch] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState('C');

  // Get the current weather and five-day forecast whenever the city changes.
  useEffect(() => {
    setLoading(true);
    setError('');
    setWeather(null);

    const address = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
    const weatherRequest = from(
      fetch(address).then((response) => {
        if (!response.ok) {
          throw new Error('Could not load weather. Please try again.');
        }
        return response.json();
      }),
    );

    // RxJS sends the API result to these simple success and error handlers.
    const subscription = weatherRequest.subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setError(err.message);
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  // Search the Geocoding API, then show the weather for the selected city.
  async function searchCity(event) {
    event.preventDefault();
    setError('');

    try {
      const address = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=1&language=en&format=json`;
      const response = await fetch(address);
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error('City not found. Check the spelling and try again.');
      }

      const result = data.results[0];
      setCity({
        name: result.name,
        country: result.country,
        latitude: result.latitude,
        longitude: result.longitude,
      });
      setSearch('');
    } catch (err) {
      setError(err.message);
    }
  }

  function displayTemperature(value) {
    if (unit === 'F') {
      return Math.round((value * 9) / 5 + 32);
    }
    return Math.round(value);
  }

  function weatherDescription(code) {
    if (code === 0) return 'Clear sky';
    if (code === 1 || code === 2) return 'Partly cloudy';
    if (code === 3) return 'Cloudy';
    if (code === 45 || code === 48) return 'Foggy';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Rain';
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return 'Snow';
    if (code >= 95) return 'Thunderstorm';
    return 'Cloudy';
  }

  function dayName(date, index) {
    if (index === 0) return 'Today';
    return new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' });
  }

  return (
    <main className="app">
      <header className="header">
        <h1>☀️ Weather App</h1>
        <div className="units">
          <button onClick={() => setUnit('C')} className={unit === 'C' ? 'selected' : ''}>°C</button>
          <button onClick={() => setUnit('F')} className={unit === 'F' ? 'selected' : ''}>°F</button>
        </div>
      </header>

      <p className="intro">Check the weather in any city.</p>

      <form className="search" onSubmit={searchCity}>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Enter a city name"
          aria-label="City name"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading && <p className="message">Loading weather...</p>}

      {weather && !loading && (
        <>
          <section className="current-weather">
            <h2>{city.name}{city.country ? `, ${city.country}` : ''}</h2>
            <WeatherIcon code={weather.current.weather_code} />
            <p className="temperature">
              {displayTemperature(weather.current.temperature_2m)}°{unit}
            </p>
            <p className="condition">{weatherDescription(weather.current.weather_code)}</p>
            <p>Feels like {displayTemperature(weather.current.apparent_temperature)}°{unit}</p>

            <div className="details">
              <p>Humidity: {weather.current.relative_humidity_2m}%</p>
              <p>Wind: {weather.current.wind_speed_10m} km/h</p>
            </div>
          </section>

          <section className="forecast">
            <h2>5-Day Forecast</h2>
            <div className="forecast-list">
              {weather.daily.time.map((date, index) => (
                <article className="forecast-day" key={date}>
                  <h3>{dayName(date, index)}</h3>
                  <WeatherIcon code={weather.daily.weather_code[index]} />
                  <p>{weatherDescription(weather.daily.weather_code[index])}</p>
                  <p>
                    <strong>{displayTemperature(weather.daily.temperature_2m_max[index])}°</strong>
                    {' / '}
                    {displayTemperature(weather.daily.temperature_2m_min[index])}°
                  </p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      <footer>Weather data from Open-Meteo</footer>
    </main>
  );
}

export default App;
