async function getWeather() {
  const city = document.getElementById('city').value;
  if (!city) {
    document.getElementById('result').innerHTML = "Please enter a city name!";
    return;
  }

  const res = await fetch(
    https://api.open-meteo.com/v1/forecast?latitude=20.59&longitude=78.96&current_weather=true
  );
  const data = await res.json();

  document.getElementById('result').innerHTML =
    `🌡 Temperature: ${data.current_weather.temperature}°C<br>
     💨 Wind Speed: ${data.current_weather.windspeed} km/h`;
}
