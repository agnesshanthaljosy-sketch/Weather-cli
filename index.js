const city = process.argv[2];

if (!city) {
  console.log("Please provide a city name.");
  console.log('Example: node index.js "London"');
  process.exit(1);
}

async function getWeather(city) {
  try {
    // Step 1: Get coordinates for the city
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      console.log(`City "${city}" not found.`);
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];

    // Step 2: Get weather data
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const weatherData = await weatherResponse.json();

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;

    console.log(`Weather in ${name}: ${temp}°C, Wind speed ${wind} km/h`);
  } catch (error) {
    console.error("Failed to fetch weather data:", error.message);
  }
}

getWeather(city);