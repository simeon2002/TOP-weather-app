import "./styles.css";
import app from "./weatherApp.js";
import view from "./view.js";
import weatherApp from "./weatherApp.js";

// console.log("loading data...");

// const weatherDataUnparsed = await app.fetchWeatherData(
//   "sportlaan 48 belgie vrasene",
// );

// const weatherData = app.parseWeatherData(weatherDataUnparsed);

// const weatherDataImperial = app.convertUnits(weatherData);

// view.displayWeatherData(weatherDataImperial);

// console.log("data loaded.");

// APP CONTROLLER

const handlePageLoad = function (e) {
  // dipslay weather data with simple message
  const msg = "Search a location to view its weather conditions for today.";
  view.InsertIntoWeatherContainer({ msg });
};

// const handleSearchInput = function (e) {
//   /** @type {HTMLInputElement} */
//   const input = e.target;
//   input.reportValidity();
// };

const handleFormSubmit = async function (e) {
  e.preventDefault();
  const formEl = e.target;

  if (!formEl.checkValidity()) {
    formEl.reportValidity();
    return;
  }

  const formData = new FormData(formEl);
  const location = formData.get("location");

  // show spinner
  const spinner = view.showSpinner();

  // fetch and parse data
  try {
    const weatherUnparsed = await app.fetchWeatherData(location);

    app.weatherData = app.parseWeatherData(weatherUnparsed);

    view.displayWeatherData(app.weatherData);
  } catch (e) {
    view.changeBodyColor("red");
    view.InsertIntoWeatherContainer({ msg: e.message });
    console.log(e);
  } finally {
    // stop spinner from loading
    view.stopSpinner(spinner);
    formEl.reset();
  }
};

const handleImperialUnitClick = function (e) {
  const checkboxEl = e.target;
  console.log(checkboxEl);
  const imperialChecked = e.target.checked;

  app.weatherData = app.convertUnits(app.weatherData);

  view.displayWeatherData(app.weatherData);
};

const init = function () {
  view.addPageLoadHandler(handlePageLoad);
  // view.addSearchInputHandler(handleSearchInput, "blur");
  view.addFormSubmitHandler(handleFormSubmit);
  view.addImperialUnitCheckboxClickHandler(handleImperialUnitClick);
};

init();
