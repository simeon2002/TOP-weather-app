let weatherData = {};

/**
 * Fetch and parse weather data from API
 * @param {string} location location to look up data for (country, location, coordinates)
 */
const fetchWeatherData = async function (location) {
  try {
    /** @type {PlainDate} */
    const currentDate = Temporal.Now.plainDateISO();

    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${currentDate.toString()}?key=FM6M93S8VRGNRXG3LUCNZXLNL&include=current&unitGroup=metric`,
    );

    if (!response.ok) {
      throw new Error(
        `Error ${response.status}: ${JSON.stringify(location)} does not exist`,
      );
    }

    const data = await response.json();

    return data;
  } catch (e) {
    console.log(e.message);
    throw e;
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
    avgTemp,
    feelslike,
    humidity,
    pressure,
    sunrise,
    sunset,
    windspeed,
    units: "metric",
  };
};

/**
 * Convert from metric to imperial and vice versa
 * @param {Object} param0 data
 * @param {string} unit unit to convert to
 * @returns
 */
const convertUnits = function (data) {
  const timeKeyValMapping = Object.entries(data)
    .filter(
      ([key, value]) =>
        key.toLowerCase().includes("temp") ||
        key.toLowerCase().includes("feels"),
    )
    .map(([timeKey, value]) => [
      timeKey,
      data.units === "metric" ? convertCtoF(value) : convertFtoC(value),
    ]);
  const windspeed =
    data.units === "metric"
      ? convertKmToMiles(data.windspeed)
      : convertMilesToKm(data.windspeed);

  const units = data.units === "metric" ? "imperial" : "metric";

  const dataNew = {
    ...data,
    ...Object.fromEntries(timeKeyValMapping),
    windspeed,
    units,
  };

  return dataNew;
};

const convertCtoF = function (temperatureC) {
  if (!Number.isFinite(temperatureC)) {
    const err = new Error("provide a valid number please.");
    console.error(err);
  }

  return Number(Math.round((temperatureC * 9) / 5 + 32 + "e1") + "e-1");
};

const convertFtoC = function (temperatureF) {
  if (!Number.isFinite(temperatureF)) {
    const err = new Error("provide a valid number please.");
    console.error(err);
  }

  return Number(Math.round(((temperatureF - 32) / 9) * 5 + "e1") + "e-1");
};

const convertKmToMiles = function (speedKm) {
  return Number(Math.round(speedKm * 0.621371 + "e1") + "e-1");
};

const convertMilesToKm = function (speedMiles) {
  return Number(Math.round(speedMiles / 0.621371 + "e1") + "e-1");
};

export default {
  fetchWeatherData,
  parseWeatherData,
  convertUnits,
  weatherData,
};
