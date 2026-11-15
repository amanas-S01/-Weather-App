export default function DayCard({ day, index, label, className = "" }) {

    if (!index){
        return (
        <div className={`day ${className}`}>
            {label ?? day.name}
            <p> ⬆ {day.max}°C</p>
            <p> ⬇ {day.min}°C</p>
            <p>💨 {day.wind} Km/H</p>
            {day.rain > 0 && <p>🌦️ {day.rain} mm</p>}
            {day.expectedRain != null && <p>☔ {day.expectedRain}%</p>}
        </div>
    )
    }
    return (
        <div className={`day ${className}`}>
            {label ?? day.name}
            <p> ⬆ {day.max}°C</p>
            <p> ⬇ {day.min}°C</p>
            <p>💨 {day.wind} Km/H</p>
            {day.rain > 0 && <p>🌦️ {day.rain} mm</p>}
            {day.expectedRain != null && <p>☔ {day.expectedRain}%</p>}
        </div>
    )


    
}