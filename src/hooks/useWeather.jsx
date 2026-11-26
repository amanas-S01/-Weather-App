import { useEffect, useState } from "react";

export default function useWeather(latitude, longitude) {
    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(() => {
        if (latitude == null || longitude == null) return
        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)
                const params = new URLSearchParams({
                    latitude,
                    longitude,
                    current: "temperature_2m",
                    daily: "temperature_2m_max,temperature_2m_min,wind_speed_10m_max,weather_code,precipitation_sum,precipitation_probability_max",
                    hourly: "temperature_2m,precipitation_probability,wind_speed_10m,weather_code",
                    forecast_days: 8,
                    timezone: "auto",
                })
                const resp = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`)
                if (!resp.ok) {
                    throw new Error("data not downloaded")
                }
                const data = await resp.json()
                setWeatherData(data)
                console.log(data)
            } catch (e) {
                setError(e.message)
            } finally {
                setLoading(false)
            }

        }
        fetchData()
    }, [latitude, longitude])
    return { weatherData, loading, error }

}
