import { Spinner } from "spin.js";
import "spin.js/spin.css";

const weatherContainer = document.querySelector(".weather-container");
const searchInput = document.querySelector('input[type = "search"]');
const formEl = document.querySelector("form");
const imperialUnitsCheckbox = document.querySelector('input[type="checkbox"]');

/**
 * Display weather data for a location
 * @param {Object} param0 weather data object
 */
const displayWeatherData = function (data) {
  clearWeatherDisplay();
  if (data.avgTemp >= 25) changeBodyColor("lightgreen");
  else changeBodyColor("lightblue");

  const listEl = generateWeatherListEl(data);

  InsertIntoWeatherContainer({ el: listEl });
};

const changeBodyColor = function (color) {
  document.querySelector(".app-container").style.backgroundColor = color;
};

const generateWeatherListEl = function (data) {
  const keyItemMapping = {
    resolvedAddress: {
      name: "resolved address",
    },
    datetime: {
      name: "date",
    },
    tempmax: {
      name: "maximum temperature",
      unit: data.units === "metric" ? "°C" : "°F",
    },
    tempmin: {
      name: "minimum temperature",
      unit: data.units === "metric" ? "°C" : "°F",
    },
    avgTemp: {
      name: "average temperature",
      unit: data.units === "metric" ? "°C" : "°F",
    },
    feelslike: {
      name: "Feels like",
      unit: data.units === "metric" ? "°C" : "°F",
    },
    pressure: {
      name: "pressure",
      unit: "hPa",
    },
    windspeed: {
      name: "wind speed",
      unit: data.units === "metric" ? "km/h" : "mi/h",
    },
    humidity: {
      unit: "%",
    },
  };

  /** @type {HTMLElement} */
  const listEl = document.createElement("ul");
  listEl.classList.add("weather-list");

  Object.entries(data).forEach(([key, value]) => {
    if (key === "units") return;
    const html = generateWeahterItemMarkup([key, value], keyItemMapping);
    listEl.insertAdjacentHTML("beforeend", html);
  });

  return listEl;
};

const generateWeahterItemMarkup = function ([key, value], keyItemMapping) {
  const itemMapping = keyItemMapping?.[key];
  const itemTitle = itemMapping?.name ?? key;
  const itemUnit = itemMapping?.unit ?? "";
  const itemValue = value;

  const html = `
    <li class="weather-list__item">
      <span class="list__item-title">${itemTitle}:</span>
      <span class="list__item-value">${itemValue} ${itemUnit}</span>
    </li>
`;
  return html;
};

const InsertIntoWeatherContainer = function ({ msg, el }) {
  clearWeatherDisplay();

  if (msg) {
    const pEl = document.createElement("p");
    pEl.textContent = msg;
    weatherContainer.appendChild(pEl);
    pEl.style.setProperty("color", "var(--clr-gray-700)");
  }
  if (el) weatherContainer.appendChild(el);
};

const clearWeatherDisplay = function () {
  weatherContainer.innerHTML = "";
};

const showSpinner = function () {
  clearWeatherDisplay();

  var opts = {
    lines: 8, // The number of lines to draw
    length: 30, // The length of each line
    width: 10, // The line thickness
    radius: 20, // The radius of the inner circle
    scale: 0.5, // Scales overall size of the spinner
    corners: 1, // Corner roundness (0..1)
    speed: 1, // Rounds per second
    rotate: 0, // The rotation offset
    animation: "spinner-line-fade-quick", // The CSS animation name for the lines
    direction: 1, // 1: clockwise, -1: counterclockwise
    color: "#5c4242", // CSS color or array of colors
    fadeColor: "transparent", // CSS color or array of colors
    top: "50%", // Top position relative to parent
    left: "50%", // Left position relative to parent
    shadow: "0 0 1px transparent", // Box-shadow for the lines
    zIndex: 2000000000, // The z-index (defaults to 2e9)
    className: "spinner", // The CSS class to assign to the spinner
    position: "absolute", // Element positioning
  };

  const spinner = new Spinner(opts);
  console.log(spinner);
  spinner.spin(weatherContainer);

  return spinner;
};

const stopSpinner = function (spinner) {
  spinner.stop();
};

const addPageLoadHandler = function (handler) {
  document.addEventListener("DOMContentLoaded", handler);
};

const addSearchInputHandler = function (handler, eventType = "input") {
  searchInput.addEventListener("blur", handler);
};

const addFormSubmitHandler = function (handler) {
  formEl.addEventListener("submit", handler);
};

const addImperialUnitCheckboxClickHandler = function (handler) {
  imperialUnitsCheckbox.addEventListener("click", handler);
};

export default {
  displayWeatherData,
  InsertIntoWeatherContainer,
  addPageLoadHandler,
  addSearchInputHandler,
  addFormSubmitHandler,
  addImperialUnitCheckboxClickHandler,
  showSpinner,
  stopSpinner,
  changeBodyColor,
};
