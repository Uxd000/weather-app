async function fetchWeather(location) {

    const API_KEY = "4XFVV8LQBWUGQAXQPA4AG28HY"
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}` ;

    const response = await fetch(url);
    const data = await response.json();

    return data;

    
}

export default fetchWeather;