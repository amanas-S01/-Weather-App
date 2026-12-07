import '../App.css'
import { useState } from 'react'
import { Link } from 'react-router'
import { useOutletContext } from 'react-router'
import DayCard from '../Components/dayCard'
import WeatherMap from '../Components/WeatherMap'

function App() {

  const { days, coord,search } = useOutletContext()
  const [layer, setLayer] = useState("radar")
  return (
    <>
      {days && (
        <div className='daysStatus'>
          <DayCard
            day={days[0]}
            index={0}
            label={`Today (${days[0].name})`}
            className='currentDay'
          />
          <section className='dayContainer'>
            {days.slice(1).map((day, i) => {
              return (
                <Link key={day.date} to={`/day/${day.date}` }>
                  <DayCard                    
                    day={day}
                  />
                </Link>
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
