import './App.css'
import { useState } from 'react'
import useWeather from './hooks/useWeather'
import WeatherMap from './Component/weatherMap'
import useLocation from './hooks/useLocation'
function App() {
  const { coord, error: locationError } = useLocation()
  const { weatherData, loading, error } = useWeather(coord.latitude, coord.longitude)
  const days = weatherData?.daily.time.map((date, i) => ({
    date,
    name: new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "long" }),
    max: weatherData.daily.temperature_2m_max[i],
    min: weatherData.daily.temperature_2m_min[i],
    wind: weatherData?.daily?.wind_speed_10m_max[i]
  }))
  const timezone = weatherData?.timezone
  const zoneName = timezone?.split("/").pop().replaceAll("_", " ")
  const [layer, setLayer] = useState("radar")
  const current = weatherData?.current
  const currentTime = current && new Date(current.time).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
  const currentDate = current && new Date(current.time).toLocaleDateString("en-US", { year: "numeric", month: "numeric", day: "numeric" })
  console.log(currentTime, currentDate, current)
  return (
    <>

      <header className='header'>
        <div className='navBar'>
          <div>
            <h3>Météo à {zoneName ?? "...."}</h3>
            <h3 className='headerDate'>{currentDate} · {currentTime}</h3>
          </div>
          <h3><a href="#">Today</a></h3>
          <h3><a href="#">Tomorrow</a></h3>
          <h3><a href="#">Next 7 Days</a></h3>
        </div>
        <div className='cherchBar'>
          <input type='text' className='cherchInput' />
        </div>
      </header>
      {days && (
        <div className='daysStatus'>
          <div className='currentDay day'
            style={{ width: 250, height: 170 }}>
            Today ({days[0].name})
            <p> ⬆ {days[0].max}°C</p>
            <p> ⬇ {days[0].min}°C</p>
            <p>💨 {days[0].wind} Km/H</p>
          </div>
          <section className='dayContainer'>
            {days.slice(1).map((day, index) => {
              return (<div className="day" key={day.date}>
                <h3>{days[index].name}</h3>
                <p> ⬆ {days[index].max}°C</p>
                <p> ⬇ {days[index].min}°C</p>
                <p>💨 {days[index].wind} Km/H</p>
              </div>)
            })}
          </section>
        </div>)}
      <section className="geoMap">
        <div className='layerChoice'>
          <select name="layer" value={layer} id="layer" onChange={((e) => { setLayer(e.target.value) })}>
            <option value="radar">Radar</option>
            <option value="temperature">Temperature</option>
            <option value="wind-speed">Wind Speed</option>
            <option value="cloud-cover">Cloude Speed</option>
            <option value="humidity">Humidity</option>
          </select>
        </div>
        <WeatherMap latitude={coord.latitude} longitude={coord.longitude} layer={layer} />
      </section>
    </>
  )
}

export default App
