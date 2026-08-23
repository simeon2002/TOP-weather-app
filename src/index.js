import "./styles.css";
import app from "./weatherApp.js";
import view from "./view.js";

console.log("loading data...");

const weatherData = await app.fetchWeatherData("sportlaan 48 belgie vrasene");
console.log(weatherData);

const parsedWeatherData = app.parseWeatherData(weatherData);

view.displayWeatherData(parsedWeatherData);

console.log("data loaded.");
