async function getWeather() {
  let city = document.getElementById("city").value.trim();
  if (!city) {
    document.getElementById("result").innerText = "Please enter a city name.";
    return;
  }

  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=PASTE_YOUR_API_KEY_HERE&units=metric`
    );
    let data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerText = "❌ City not found!";
      return;
    }

    document.getElementById("result").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temperature: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      <p>☁️ Weather: ${data.weather[0].main} (${data.weather[0].description})</p>
    `;
  } catch (error) {
    document.getElementById("result").innerText = "⚠️ Error fetching weather data!";
  }
}
