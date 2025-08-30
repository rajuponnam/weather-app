import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found");
        setLoading(false);
        return;
      }
      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country,
        temperature: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
        code: weatherData.current_weather.weathercode,
      });
    } catch (err) {
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    61: "🌧️",
    71: "❄️",
    95: "⛈️",
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        width: "100%",
        background:
          "linear-gradient(to bottom right, #60a5fa, #2563eb, #1e3a8a)",
        padding: "20px",
      }}
    >
      {/* Centered container */}
      <div
        className="text-center"
        style={{
          maxWidth: "600px",
          width: "100%",
        }}
      >
        {/* Heading */}
        <h1 className="fw-bold display-3 mb-4 text-warning">Weather Now 🌍</h1>

        {/* Search Bar */}
        <div className="input-group mb-4 shadow">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="form-control form-control-lg"
          />
          <button
            onClick={fetchWeather}
            className="btn btn-warning btn-lg fw-bold"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="fs-3 fw-bold">Fetching weather...</p>}

        {/* Error */}
        {error && (
          <div className="alert alert-danger fs-5 fw-bold">{error}</div>
        )}

        {/* Weather Card */}
        {weather && (
          <div
            className="card shadow-lg border-0 rounded-4 p-4 bg-opacity-75 bg-dark text-white mx-auto"
            style={{ maxWidth: "400px" }}
          >
            <div className="display-1 mb-3">
              {weatherIcons[weather.code] || "🌡️"}
            </div>
            <h2 className="fw-bold fs-2 mb-2">
              {weather.city}, {weather.country}
            </h2>
            <p className="display-4 fw-bold">{weather.temperature}°C</p>
            <p className="fs-4">💨 {weather.wind} km/h wind</p>
          </div>
        )}
      </div>
    </div>
  );
}
