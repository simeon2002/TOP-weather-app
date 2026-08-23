import "./styles.css";
import app from "./weatherApp.js";
import view from "./view.js";

console.log("loading data...");

const weatherDataUnparsed = await app.fetchWeatherData(
  "sportlaan 48 belgie vrasene",
);
console.log(weatherData);

const weatherData = app.parseWeatherData(weatherData);

const weatherDataImperial = app.convertUnits(parsedWeatherData);

view.displayWeatherData(weatherDataImperial);

console.log("data loaded.");
