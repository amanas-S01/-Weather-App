import { Outlet } from 'react-router'
import useWeather from '../hooks/useWeather'
import useLocation from '../hooks/useLocation'
import Header from '../Components/header'

export default function Layout() {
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
    const current = weatherData?.current
    const currentTime = current && new Date(current.time).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    const currentDate = current && new Date(current.time).toLocaleDateString("en-US", { year: "numeric", month: "numeric", day: "numeric" })

    return (
        <>
            <Header zoneName={zoneName} currentTime={currentTime} currentDate={currentDate} days={days}/>
            <Outlet context={{ coord, error, weatherData, days, loading, locationError }} />
        </>

    )
}