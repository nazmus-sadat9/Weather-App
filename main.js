// Dom collection
const boxes = document.querySelectorAll('.boxes');

const weather_temp = document.getElementById('temperature');

const weather_feelLike = document.getElementById('feelLike');

const weather_humidity = document.getElementById('humidity');

const weather_wind = document.getElementById('wind');

const weather_pressure = document.getElementById('pressure');

const weather_visibility = document.getElementById('visibility');

const weather_aqi = document.getElementById('aqi');

const nameOfCity = document.getElementById('CityHeader');

const weatherCondition = document.getElementById('weatherCondition');

const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');

const infoBox = document.getElementById('infoBox');

const mainIcon = document.getElementById('weatherIcon');

const form = document.getElementById('form');
const cityName = document.getElementById('cityName');
const apiKey = "16a64b099f817e84790791969859cd5a";

// weather conditions icon
const weatherIcons = {
  "Clear": "fa-cloud",
  "Clouds": "fa-cloud-sun",
  "Rain": "fa-cloud-showers-heavy",
  "Drizzle": "fa-cloud-rain",
  "Thunderstorm": "fa-bolt-lightning",
  "Snow": "fa-snowflake",
  "Mist": "fa-smog",
  "Smoke": "fa-smog",
  "Haze": "fa-smog",
  "Dust": "fa-smog",
  "Fog": "fa-smog",
  "Sand": "fa-smog",
  "Ash": "fa-smog",
  "Squall": "fa-wind",
  "Tornado": "fa-tornado"
};

// add weather icon 
async function addWeatherIcon(condition) {
  const icon = await condition.weather[0].main;
  
  const iconClass = weatherIcons[icon] || "fa-cloud";

  console.log(icon);
  mainIcon.className = `fa-solid ${iconClass}`;
}


// autocratic locate 
const success = async (position) => {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  
  try {
    // get the location
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
    );
    
    // get location json
    const data = await response.json();
    
    // get city name
    const city = data.address.city || data.address.town || data.address.village;
    
    // pass the city name
    autocraticWeather(city);
    
  } catch (err) {
    console.error("Geocoding failed:", err);
  }
};

// location error
const error = (err) => {
  alert("Make sure your GPS is on.");
};

// define the location 
const options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0
};

// get the area position
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(success, error, options);
}


// default function 
async function autocraticWeather(city){
  
  // loading effects
  boxes.forEach((box)=>{
    box.classList.add('active');
  });
  
  // get the city name
  const defaultCityName = await city;
  
  // weather api
  const url = await `https://api.openweathermap.org/data/2.5/weather?q=${defaultCityName}&appid=${apiKey}&units=metric`;
  
  try {
    // fetch the url
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Not foundh');
    }
    
    // get weather json
    const data = await response.json();
    weatherInfo(data);
    timingFunc(data);
    addWeatherIcon(data);
    infoBox.innerText = "Weather";
    
    boxes.forEach((box) => {
      box.classList.remove('active');
    });
    
  }
  
  catch (err) {
    console.error(err);
  }
}


// search city and load data
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  
  const city = cityName.value.trim();
  
  // input validation 
  if(city !== ''){
    infoBox.innerText = "Loading...";
    boxes.forEach((box)=>{
      box.classList.add('active');
    });
  }
  
  // weather api
  const url = await `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    // fetch the url
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Enter a valid name!');
    }
    
    // get weather json
    const data = await response.json();
    
    infoBox.innerText = "Weather";
    
    boxes.forEach((box) => {
      box.classList.remove('active');
    });
    
    weatherInfo(data);
    timingFunc(data);
    addWeatherIcon(data);
  }
  
  catch (error) {
    console.error(error);
    infoBox.innerText = "Invalid input!";
    boxes.forEach((box)=>{
      box.classList.remove('active');
    });
  }
});


// add weather details function 
async function weatherInfo(data){
  const weatherJson = await data;
  
  // add weather details 
  nameOfCity.textContent = `${weatherJson.sys.country}, ${weatherJson.name}`;
  
  // weather description
  weatherCondition.textContent = weatherJson.weather[0].description;
  
  // weather temperature 
  weather_temp.textContent = `${Math.floor(weatherJson.main.temp)} °C`;
  
  // weather feels like temperature
  weather_feelLike.textContent = `${(weatherJson.main.feels_like).toFixed(1)} °C`;
  
  // weather air pressure 
  weather_pressure.textContent = `${weatherJson.main.pressure} hPa`;
  
  // weather humidity
  weather_humidity.textContent = `${weatherJson.main.humidity} %`;
  
  // weather wind speed
  weather_wind.textContent = `${weatherJson.wind.speed} km/h`;
  
  // weather visibility wind speed
  weather_visibility.textContent = `${(weatherJson.visibility)/1000} km`;
  
}

// time function
async function timingFunc(value){
  const data = await value;
 
  const sunriseS = data.sys.sunrise;
  const sunsetS = data.sys.sunset;
  
  const date1 = new Date(sunriseS * 1000);
  const date2 = new Date(sunsetS * 1000);
  
  const hour1 = date1.getHours();
  const minuit1 = date1.getMinutes();
  const hour2 = date2.getHours();
  const minuit2 = date2.getMinutes();
  
  // sunrise time
  sunrise.textContent = `${hour1}: ${minuit1}`;
  
  // sunset time
  sunset.textContent = `${hour2}: ${minuit2}`;
}

