import { useEffect, useState } from "react";

export default function WeatherState(latitude , longitude) {
    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(() => {
        const fetchData = async () => {
            try {
                const resp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitue}&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=auto`)
                if (!resp.ok) {
                    throw new Error("data not downloaded")
                }
                const data = await resp.json()
                setWeatherData(data)
                console.log(data)
            } catch (e) {
                setError(e)
            } finally {
                setLoading(false)
            }

        }
        fetchData()
    },[])
    return { weatherData, loading, error }

}
