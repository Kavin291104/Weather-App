const apiKey="e79adae1b6d134521c3b3bb42162780e"


/* AUTO LOAD LOCATION */

window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(successLocation, errorLocation);
    }
};



/* BUTTON LOCATION DETECT */

function detectLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(successLocation,errorLocation)

}else{

alert("Geolocation not supported")

}

}



function successLocation(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    getWeatherByCoords(lat, lon);
}



function errorLocation() {
    alert("Location access denied. Please search manually.");
}



/* SEARCH CITY WEATHER */

async function getWeather(){

let city=document.getElementById("city").value

let current=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

)

let data=await current.json()

displayCurrent(data)

getForecast(city)

}



/* DISPLAY CURRENT WEATHER */

function displayCurrent(data){

document.getElementById("cityName").innerText=data.name

document.getElementById("temp").innerText=data.main.temp+"°C"

document.getElementById("condition").innerText=data.weather[0].main

document.getElementById("humidity").innerText=data.main.humidity+"%"

document.getElementById("wind").innerText=data.wind.speed+" m/s"

document.getElementById("pressure").innerText=data.main.pressure

document.getElementById("feels").innerText=data.main.feels_like+"°C"

document.getElementById("icon").src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`


let sunrise=new Date(data.sys.sunrise*1000)

let sunset=new Date(data.sys.sunset*1000)

document.getElementById("sunrise").innerText=

sunrise.toLocaleTimeString()

document.getElementById("sunset").innerText=

sunset.toLocaleTimeString()

}



/* FORECAST */

async function getForecast(city){

let res=await fetch(

`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`

)

let data=await res.json()

let forecastDiv=document.getElementById("forecast")

let hourlyDiv=document.getElementById("hourly")

forecastDiv.innerHTML=""

hourlyDiv.innerHTML=""



/* hourly */

for(let i=0;i<8;i++){

let item=data.list[i]

hourlyDiv.innerHTML+=`

<div class="hour">

<p>${item.dt_txt.split(" ")[1].slice(0,5)}</p>

<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<p>${item.main.temp}°C</p>

</div>

`

}



/* 5 day */

for(let i=0;i<5;i++){

let day=data.list[i*8]

forecastDiv.innerHTML+=`

<div class="day">

<p>${day.dt_txt.split(" ")[0]}</p>

<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">

<p>${day.main.temp}°C</p>

</div>

`

}

}



/* WEATHER USING GPS */

async function getWeatherByCoords(lat, lon) {

let response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
);

let data = await response.json();

displayCurrent(data);

getForecast(data.name);

}