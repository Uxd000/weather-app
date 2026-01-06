
function renderWeather(weather){

    const container = document.querySelector(".weather-output");
    container.innerHTML = "<p>Loading...</p>";
    container.innerHTML = "";


    const location = document.createElement("h2");
    location.textContent = weather.location;

    const temp = document.createElement("p");
    temp.textContent = `Temperature: ${weather.temperature}°F`;

    const feelsLike = document.createElement("p");
    feelsLike.textContent = `Feels like: ${weather.feelsLike}°F`;

    const humidity = document.createElement("p");
    humidity.textContent = `Humidity: ${weather.humidity}%`;

    const sunrise = document.createElement("p");
    sunrise.textContent = `Sunrise: ${weather.sunrise}`;

    const sunset = document.createElement("p");
    sunset.textContent = `Sunset: ${weather.sunset}`;

    container.append(
        location,
        temp,
        feelsLike,
        humidity,
        sunrise,
        sunset
    );

}

export default renderWeather;