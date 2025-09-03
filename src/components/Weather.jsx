import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import cloud_icon from '../assets/cloud.png'
import cloudy_icon from '../assets/cloudy.png'
import rain_icon from '../assets/rain.png'
import rainyday_icon from '../assets/rainyday.png'
import snowy_icon from '../assets/snowy.png'
import sun_icon from '../assets/sun.png'
import weather_icon from '../assets/weather.png'
import wind_icon from '../assets/wind.png'
const Weather = () => {
  const inputRef = useRef()
const [weatherData, setWeatherData] = useState(false);
const allIcons = {
  "01d": cloud_icon,
  "01n": cloud_icon,
  "02d": cloud_icon,
  "02n": rain_icon,
  "03n": snowy_icon,
  "03d": snowy_icon,
  "09n": cloud_icon,
  "09d": cloud_icon,
  "13d": snowy_icon,
  "13n": snowy_icon,
}
  const search = async(city)=>{
    if(city===""){
      alert("Enter City Name");
        return;
      
    }
    try{
      const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
    const data = await response.json();

if(!response.ok){
  alert(data.message);
  return;
}

    console.log(data);
    const icon = allIcons[data.weather[0].icon] || cloud_icon;
    setWeatherData({
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      temperature: Math.floor(data.main.temp),
      location: data.name,
      icon: icon
    })
    }catch(error){
setWeatherData(false);
console.error("Error in fetching weather data");
    }
  }
 useEffect(()=>{
  search("London")
 },[])
  return (
    
      <div className="weather">
        <div className="search-bar">
            <input ref={inputRef} type="text" placeholder='Search'/>
            <img src={search_icon} id='search-id' alt="" onClick={()=>search(inputRef.current.value)} />
        </div>
        

         {weatherData?<>
        <img src={weatherData.icon} alt="" className='weather-icon'/>
        <p className='temp'>{weatherData.temperature}</p>
        <p className='location'>{weatherData.location}</p>
        <div className="weather-data">
          <div className="col">
            <img src={weather_icon} alt="" />
            <div>
            <p>{weatherData.humidity}%</p>
            <span>Humidity</span>
            </div>
          </div>
          
        
        <div className="col">
            <img src={wind_icon} alt="" />
            <div>
            <p>{weatherData.windSpeed}Km/h</p>
            <span>Wind Speed</span>
          </div>
      </div>
    </div>
        </>:<></>}
    </div>
  )
}

export default Weather 
