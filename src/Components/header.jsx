import { NavLink,Link } from "react-router";
export default function Header({ zoneName, currentDate, currentTime, days }) {
  const today = days?.[0]
  const tomorrow = days?.[1]
  return (
  <header className='header'>
    <div className='navBar'>
      <div>
        <h3><NavLink to="/" className="NavLink">Météo à {zoneName ?? "...."}</NavLink></h3>
        <h3 className='headerDate'>
          {currentDate && currentTime ? `${currentDate} · ${currentTime}` : "..."}
        </h3>
      </div>
      {today && <h3><NavLink to={`/day/${today.date}`} className="NavLink">Today</NavLink></h3>}
      {tomorrow && <h3> <NavLink to={`/day/${tomorrow.date}`} className="NavLink">Tomorrow</NavLink></h3>}
      <h3><NavLink to='/' className="NavLink">Next 7 Days</NavLink></h3>
    </div >
    <div className='cherchBar'>
      <input type='text' className='cherchInput' />
    </div>
  </header >
  )
}