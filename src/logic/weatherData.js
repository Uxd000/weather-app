
import fetchWeather from "../api/weather";


function processWeatherData(rawData) {

    const today = rawData.days[0];

    return{

        temperature: today.temp,
        feelsLike: today.feelslike,
        humidity: today.humidity,
        sunrise: today.sunrise,
        sunset: today.sunset,
        condition: today.condition,
        loaction: rawData.resolvedAddress,
    };


    
}

export default processWeatherData;