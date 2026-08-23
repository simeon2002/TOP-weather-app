/**
 * Display weather data for a location
 * @param {Object} param0 weather data object
 */
const displayWeatherData = function ({ ...data }) {
  console.table(data);
};

export default { displayWeatherData };
