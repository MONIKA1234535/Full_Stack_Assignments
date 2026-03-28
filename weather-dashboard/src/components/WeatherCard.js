import React from "react";

function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2>{weather.name}</h2>
      <p>🌡 Temp: {weather.main.temp}°C</p>
      <p>☁ Weather: {weather.weather[0].main}</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;