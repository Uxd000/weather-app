import "./style.css";
import fetchWeather from "./api/weather";
import processWeatherData from "./logic/weatherData";
import renderWeather from "./ui/renderWeather";


console.log("Weather App starting...");


document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#weather-form");
    const input = document.querySelector("#location-input");

    form.addEventListener("submit", async (event) => { 


        event.preventDefault();

        const location=input.value.trim();

        if(!location) return;

        const rawData = await fetchWeather(location);

        const processedData = processWeatherData(rawData);

        renderWeather(processedData);


    });
    
});





