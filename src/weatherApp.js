/**
 * Fetch and parse weather data from API
 * @param {string} location location to look up data for (country, location, coordinates)
 */
const fetchWeatherData = async function (location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/2026-08-22?key=FM6M93S8VRGNRXG3LUCNZXLNL&include=current&unitGroup=metric`,
    );

    if (!response.ok) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }

    const weatherData = await response.json();

    return weatherData;
  } catch (e) {
    console.log(e.message);
  }
};

const parseWeatherData = function (weatherData) {
  const {
    resolvedAddress,
    timezone,
    days: [
      {
        datetime,
        description,
        tempmax,
        tempmin,
        temp: avgTemp,
        feelslike,
        humidity,
        pressure,
        sunrise,
        sunset,
        windspeed,
      },
    ],
  } = weatherData;

  return {
    resolvedAddress,
    timezone,
    datetime,
    description,
    tempmax,
    tempmin,
    temp: avgTemp,
    feelslike,
    humidity,
    pressure,
    sunrise,
    sunset,
    windspeed,
  };
};

const convertUnits = function ({ ...data }, unit = "metric") {};

const convertCtoF = function (temperatureC) {
  if (!Number.isFinite(temperatureC)) {
    const err = new Error("provide a valid number please.");
    console.error(err);
  }

  return (temperatureC * 9) / 5 + 32;
};

export default { fetchWeatherData, parseWeatherData };
