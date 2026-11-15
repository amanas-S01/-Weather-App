import '../App.css'
import { useState } from 'react'
import useWeather from '../hooks/useWeather'
import useLocation from '../hooks/useLocation'
import WeatherMap from '../Component/weatherMap'
import DayCard from '../Component/dayCard'
import Header from '../Component/header'
function App() {
  const { coord, error: locationError } = useLocation()
  const { weatherData, loading, error } = useWeather(coord.latitude, coord.longitude)
  const days = weatherData?.daily.time.map((date, i) => ({
    date,
    name: new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "long" }),
    max: weatherData.daily.temperature_2m_max[i],
    min: weatherData.daily.temperature_2m_min[i],
    wind: weatherData.daily.wind_speed_10m_max?.[i],
    rain: weatherData.daily.precipitation_sum?.[i],
    expectedRain: weatherData.daily.precipitation_probability_max?.[i],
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

      <Header zoneName={zoneName} currentTime={currentTime} currentDate={currentDate} />
      {days && (
        <div className='daysStatus'>
          <DayCard
            day={days[0]}
            index={0}
            label={`today (${days[0].name})`}
            className='currentDay'
          />
          <section className='dayContainer'>
            {days.slice(1).map((day, i) => {
              return (
                <DayCard
                  key={day.date}
                  day={day}
                  index={i + 1}
                />
              )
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
