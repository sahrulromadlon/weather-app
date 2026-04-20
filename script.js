const apiKey = "de67efa088cc653df6d665f8e9be13c2";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const $ = (el) => document.querySelector(el);

const searchBox = $(".search input");
const searchBtn = $(".search button");
const weatherBox = $(".weather");
const errorBox = $(".error");
const weatherIcon = $(".weather-icon");

const cityEl = $(".city");
const tempEl = $(".temp");
const humidityEl = $(".humidity");
const windEl = $(".wind");

const icons = {
  Clouds: "clouds",
  Clear: "clear",
  Rain: "rain",
  Drizzle: "drizzle",
  Mist: "mist",
  Snow: "snowy",
};

async function checkWeather(city) {
  if (!city) return;

  try {
    const res = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
    const data = await res.json();

    if (!res.ok) throw new Error();

    cityEl.textContent = data.name;
    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${Math.round(data.wind.speed)} km/h`;

    const icon = icons[data.weather[0].main] || "clouds";
    weatherIcon.src = `assets/${icon}.png`;

    weatherBox.style.display = "block";
    errorBox.style.display = "none";
  } catch {
    weatherBox.style.display = "none";
    errorBox.style.display = "block";
  }
}

const searchWeather = () => checkWeather(searchBox.value.trim());

searchBtn.addEventListener("click", searchWeather);

searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchWeather();
});
