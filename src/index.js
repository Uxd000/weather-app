import "./style.css";
import fetchWeather from "./api/weather";
import processWeatherData from "./logic/weatherData";


console.log("Weather App starting...");

async function testFunction() {
    const weatherData = await fetchWeather("dubai");
    const processed = processWeatherData(weatherData);

    console.log(processed);
    
    
}

testFunction();