import './App.css'
import WeatherState from './hooks/useWeather'
import WeatherMap from './Component/weatherMap'
import useLocation from './hooks/useLocation'
function App() {
  const { coord, error: locationError } = useLocation()
  const { weatherData, loading, error } = WeatherState(coord.latitude, coord.longitude)
  const days = weatherData?.daily.time.map((date, i) => ({
    date,
    name: new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "long" }),
    max: weatherData.daily.temperature_2m_max[i],
    min: weatherData.daily.temperature_2m_min[i]
  }))
  const timezone = weatherData?.timezone

  return (
    <>


      <div className='navBar'>
        <h3>Metio At {timezone}</h3>
        <h3><a href="#">Today</a></h3>
        <h3><a href="#">Tomorrow</a></h3>
        <h3><a href="#">Next 7 Days</a></h3>
      </div>
      {days && (
        <div className='daysStatus'>
          <div className='currentDay day'
            style={{ width: 250, height: 170 }}>
            Today ({days[0].name})
            <p> ⬆ {days[0].max}°C</p>
            <p> ⬇ {days[0].min}°C</p>
          </div>
          <section className='dayContainer'>
            {days.map((day,index) => {
              return (<div className="day" key={day.date}>
                <h3>{days[index].name}</h3>
                <p> ⬆ {days[index].max}°C</p>
                <p> ⬇ {days[index].min}°C</p>
              </div>)
            })}
          </section>
        </div>)}
      <section className="geoMap">
        <WeatherMap latitude={coord.latitude} longitude={coord.longitude}/> 
      </section>
    </>
  )
}

export default App
