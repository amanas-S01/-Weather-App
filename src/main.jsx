import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DayDetail from './pages/DayDetail.jsx'
import Week from './pages/Week.jsx'
import Layout from './pages/layout.jsx'
import App from './pages/App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/-Weather-App">
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<App />} />
          <Route path='/day/:date' element={<DayDetail />} />
          <Route path="/week" element={<Week />} />
          <Route path='*' element={<p>Page not found</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
