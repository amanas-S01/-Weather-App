import { useOutletContext } from "react-router";
import DayCard from '../Components/dayCard.jsx'

export default function Week() {
    const { days } = useOutletContext()
    if (!days) return "loading ..."
    const week = days.slice(1, 8)

    return (
        <main className="dayPage">
            <h1>Next Week</h1>
            <section className="dayContainer">
                {week.map((day) => {
                    return (<DayCard key={day.date}
                        day={day}
                        to={`/day/${day.date}`}
                    />)
                })}
            </section>
        </main>
    )
}