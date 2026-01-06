import "./style.css";
import fetchWeather from "./api/weather";
import processWeatherData from "./logic/weatherData";
import renderWeather from "./ui/renderWeather";


console.log("Weather App starting...");

async function testFunction() {
    const weatherData = await fetchWeather("dubai");
    const processed = processWeatherData(weatherData);

    renderWeather(processed);
    

}

testFunction();