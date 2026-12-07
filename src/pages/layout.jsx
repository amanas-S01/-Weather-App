import { Outlet, useSearchParams } from 'react-router'
import useWeather from '../hooks/useWeather'
import useLocation from '../hooks/useLocation'
import Header from '../Components/Header'

export default function Layout() {
    const [searchParams] = useSearchParams()
    const { coord: myCoord, error: locationError } = useLocation()

    // a searched city (in the URL) wins over your own position
    const lat = Number(searchParams.get("lat"))
    const lon = Number(searchParams.get("lon"))
    const cityName = searchParams.get("name")
    const hasCity = searchParams.has("lat") && searchParams.has("lon")
        && Number.isFinite(lat) && Number.isFinite(lon)

    const coord = hasCity ? { latitude: lat, longitude: lon } : myCoord

    // added to the links so the city stays selected on every page
    const search = searchParams.toString() ? `?${searchParams.toString()}` : ""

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
            <Header
                zoneName={zoneName}
                cityName={hasCity ? cityName : null}
                currentTime={currentTime}
                currentDate={currentDate}
                days={days}
                search={search}
            />
            <Outlet context={{ coord, error, weatherData, days, loading, locationError, search }} />
        </>
    )
}