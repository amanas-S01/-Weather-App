import { useState } from 'react'
import './App.css'
import WeatherState from './hooks/useWeather'
function App() {
  const [count, setCount] = useState(0)
  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const [coord , setCoord ] = useState(null,null)
  const { weatherData, loading, error } = WeatherState(coord.latitude , coord.longitude)
  return (
    <>
      {/* <div className='navBar'>
        <h3><a href="#">Today</a></h3>
        <h3><a href="#">Tomorrow</a></h3>
        <h3><a href="#">Next 7 Days</a></h3>
      </div>
      <div className='daysStatus'>
        <div className='currentDay day'style={{width:250 , height:170}}
        >Today</div>
        <section className='dayContainer'>
          {weekDays.map((day, index) => {
            return <div className={`${day} day`}>{day}</div>
          })}
        </section>
      </div>
      <section className='localisation'>
          <iframe src="" frameborder="0">
            
          </iframe>
      </section> */}

      <div>{weatherData ? JSON.stringify(weatherData) : "Weather loading ..."}</div>
      <p>{loading && "Data loading ..."}</p>
      <p>{error && "Error loading ..."}</p>

    </>
  )
}

export default App
