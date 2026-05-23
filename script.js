const apikey = '97d446689192c9fffaaf7d0c2cdc74e2';
const apiUrl ='https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

const searchbox = document.querySelector('.weather-search input');
const searchbtn = document.querySelector('.weather-search button');
const icon = document.querySelector('.weather-icon');
async function getWeather(city){
  const response = await fetch(apiUrl + city + `&appid=${apikey}`);
  var data = await response.json();
  console.log(data);

  document.querySelector('.city').innerHTML = data.name;
   document.querySelector('.weather').innerHTML = data.weather[0].description;
  document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°C';
  document.querySelector('.humidity').innerHTML = data.main.humidity + '%';
   document.querySelector('.wind').innerHTML = data.wind.speed + ' km/h';
   
 
  const condition = data.weather[0].main;

if (condition === 'Clouds') {
  icon.className = 'fa-solid weather-icon fa-cloud text-secondary';
} 
else if (condition === 'Clear') {
  icon.className = 'fa-solid weather-icon fa-cloud-sun text-warning';
} 
else if (condition === 'Rain') {
  icon.className = 'fa-solid weather-icon fa-cloud-rain text-primary';
} 
else if (condition === 'Drizzle') {
  icon.className = 'fa-solid weather-icon fa-cloud-showers-heavy text-info';
} 
else if (condition === 'Mist') {
  icon.className = 'fa-solid weather-icon fa-smog text-muted';
} 
else if (condition === 'Snow') {
  icon.className = 'fa-solid weather-icon fa-snowflake text-info';
}
 

 searchbox.value = '';
}

searchbtn.addEventListener('click',()=>{
getWeather(searchbox.value);
})


