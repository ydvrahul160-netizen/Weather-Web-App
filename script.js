
let cityName = document.querySelector('.weather_city');
let cityTime = document.querySelector('.weather_date_time');
let W_forecast = document.querySelector('.weather_forecast');
let w_icon = document.querySelector('.weather_icon');
let w_temperature = document.querySelector('.weather_temperature');
let w_minTem = document.querySelector('.weather_min');
let w_maxTem = document.querySelector('.weather_max');

let w_feelsLike = document.querySelector('.weather_feelsLike');
let w_humidity = document.querySelector('.weather_humidity');
let w_wind = document.querySelector('.weather_wind');
let w_pressure = document.querySelector('.weather_pressure');

let citySearch = document.querySelector('.weather_search');
    

// const api_key = "2d164638da6115e6b3258c81499f8298";
// const api_url = "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}";

// to get country name from country code
const getCountryName = (countryCode) => {
    return new Intl.DisplayNames([countryCode], { type: 'region' }).of(countryCode);
}

// to get date and time from dt property
const getDateTime = (dt) => {

    // let dt = 1690000000; // example dt value
    const date = new Date(dt * 1000); // convert dt from seconds to milliseconds
    const options = { // weekday: 'long', // to get the full name of the weekday
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
     };
     const formatter = new Intl.DateTimeFormat('en-US', options);
     return formatter.format(date);
};

let city = "Delhi"; // default city
cityName.innerHTML = city; // set the default city name in the HTML

// search functionality
citySearch.addEventListener('submit', (e) => {
    e.preventDefault();
    let cityName = document.querySelector('.city_name');
    city = cityName.value;
    console.log(cityName.value);
    city = cityName.value;
    getWeatherData();
    cityName.value = ""; // clear the input field after search
});

const getWeatherData = async() => {
    const weather_api_url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2d164638da6115e6b3258c81499f8298`;
    try {
        const response = await fetch(weather_api_url);
        const data = await response.json();
        console.log(data);

        const { name, weather, main, wind, sys, dt } = data;// destructuring the data object

        cityName.innerHTML = `${name}, ${getCountryName(sys.country)}`;// using the getCountryName function to get the country name from the country code
        cityTime.innerHTML = getDateTime(dt);// using the getDateTime function to get the date and time from the dt property

        W_forecast.innerHTML = data.weather[0].main;
        w_icon.innerHTML = `${data.weather[0].icon}`;
        w_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="Weather Icon">`;// using the icon property to get the weather icon from the OpenWeatherMap API

        w_temperature.innerHTML = `${Math.round(main.temp - 273.15)}°C`;// converting the temperature from Kelvin to Celsius
        w_minTem.innerHTML = `Min: ${Math.round(main.temp_min - 273.15)}°C`;// converting the minimum temperature from Kelvin to Celsius
        w_maxTem.innerHTML = `Max: ${Math.round(main.temp_max - 273.15)}°C`;// converting the maximum temperature from Kelvin to Celsius

        w_feelsLike.innerHTML = `${Math.round(main.feels_like - 273.15)}°C`;// converting the feels like temperature from Kelvin to Celsius
        w_humidity.innerHTML = `${main.humidity}%`;
        w_wind.innerHTML = `${wind.speed} m/s`;
        w_pressure.innerHTML = `${main.pressure} hPa`;

    } catch (error) {
        console.log(error);
        cityName.innerHTML = "City not found";
    }
};

document.body.addEventListener("load", getWeatherData());