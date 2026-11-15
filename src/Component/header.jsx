export default function Header({zoneName,currentDate,currentTime}){


    return (<header className='header'>
            <div className='navBar'>
              <div>
                <h3>Météo à {zoneName ?? "...."}</h3>
                <h3 className='headerDate'>{currentDate} · {currentTime}</h3>
              </div>
              <h3><a href="#">Today</a></h3>
              <h3><a href="#">Tomorrow</a></h3>
              <h3><a href="#">Next 7 Days</a></h3>
            </div>
            <div className='cherchBar'>
              <input type='text' className='cherchInput' />
            </div>
          </header>)
}