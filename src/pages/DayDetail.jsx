import { useOutletContext, useParams } from "react-router"
import DayCard from "../Components/dayCard"
import { Link } from "react-router"
export default function DayDetail() {
    const { days, loading } = useOutletContext()
    const { date } = useParams()

    if (loading || !days) return <p>Loading...</p>

    const day = days.find(d => d.date === date)
    if (!day) return <p>Day not found</p>

    return (
         <main className="dayPage">
        <Link to={`/`} className="backLink">← Return</Link>
        <DayCard day={day} className="currentDay" />
    </main>
    )
}