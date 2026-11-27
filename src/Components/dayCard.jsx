export default function DayCard({ day, label, className = "" }) {
    return (
        <div className={`day ${className}`}>
            <h3>{label ?? day.name}</h3>
            <p> ⬆ {day.max}°C</p>
            <p> ⬇ {day.min}°C</p>
            <p>💨 {day.wind} Km/H</p>
            {day.rain > 0 && <p>🌦️ {day.rain} mm</p>}
            {day.expectedRain != null && <p>☔ {day.expectedRain}%</p>}
        </div>
    )


    
}