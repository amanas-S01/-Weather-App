import { Link, NavLink } from "react-router"
import SearchBar from "./searchBar"

export default function Header({ zoneName, cityName, currentDate, currentTime, days, search = "" }) {
  const today = days?.[0]
  const tomorrow = days?.[1]

  return (
    <header className="header">
      <div className="navBar">
        <div>
          <h3><Link to="/">Météo à {cityName ?? zoneName ?? "...."}</Link></h3>
          <h3 className="headerDate">
            {currentDate && currentTime ? `${currentDate} · ${currentTime}` : "..."}
          </h3>
        </div>

        {today && <h3><NavLink to={`/day/${today.date}${search}`}>Today</NavLink></h3>}
        {tomorrow && <h3><NavLink to={`/day/${tomorrow.date}${search}`}>Tomorrow</NavLink></h3>}
        <h3><NavLink to={`/week${search}`}>Next 7 Days</NavLink></h3>
      </div>

      <SearchBar />
    </header>
  )
}