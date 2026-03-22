import React, { useEffect, useState } from 'react'

import search_icon from '../Assets/search.png'
import clear_icon from '../Assets/clear.png'
import humidity_icon from '../Assets/humidity.png'
import wind_icon from '../Assets/wind.png'
import rain_icon from '../Assets/rain.png'
import cloud_icon from '../Assets/cloud.png'
import drizzle_icon from '../Assets/drizzle.png'
import snow_icon from '../Assets/snow.png'

export const Weather = () => {

  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState("")
  const [icon, setIcon] = useState(clear_icon)

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  }

  const search = async (cityName) => {
    try {

      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${import.meta.env.VITE_APP_ID}&units=metric`

      const response = await fetch(url)
      const data = await response.json()

      console.log(data)

      if (data.cod !== 200) return

      setWeather(data)

      const iconCode = data.weather[0].icon

      setIcon(allIcons[iconCode] || clear_icon)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    search("London")
  }, [])


  return (
    <div className='weather'>

      <div className="search">

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <img
          src={search_icon}
          alt=""
          onClick={() => search(city)}
        />

      </div>

      {weather && (
        <>
          <img src={icon} alt="" className='weather-icon' />

          <p className='temperature'>
            {Math.floor(weather.main.temp)}°C
          </p>

          <p className='location'>
            {weather.name}
          </p>

          <div className='weather-data'>

            <div className='col'>
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weather.main.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className='col'>
              <img src={wind_icon} alt="" />
              <div>
                <p>{weather.wind.speed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>

          </div>
        </>
      )}

    </div>
  )
}