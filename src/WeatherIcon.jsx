function WeatherIcon({ code }) {
  let icon = '☁️';

  if (code === 0) {
    icon = '☀️';
  } else if (code === 1 || code === 2) {
    icon = '🌤️';
  } else if (code === 45 || code === 48) {
    icon = '🌫️';
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    icon = '🌧️';
  } else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    icon = '❄️';
  } else if (code >= 95) {
    icon = '⛈️';
  }

  return <span className="weather-icon" role="img" aria-label="Weather icon">{icon}</span>;
}

export default WeatherIcon;
