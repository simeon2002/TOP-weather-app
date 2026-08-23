import "./styles.css";
import app from "./weatherApp.js";
import view from "./view.js";

// console.log("loading data...");

// const weatherDataUnparsed = await app.fetchWeatherData(
//   "sportlaan 48 belgie vrasene",
// );

// const weatherData = app.parseWeatherData(weatherDataUnparsed);

// const weatherDataImperial = app.convertUnits(weatherData);

// view.displayWeatherData(weatherDataImperial);

// console.log("data loaded.");

// APP CONTROLLER
const init = function () {
  document.addEventListener("DOMContentLoaded", handlePageLoad);
};

const handlePageLoad = function (e) {};
