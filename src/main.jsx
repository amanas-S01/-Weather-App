import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DayDetail from './pages/DayDetail.jsx'
import './index.css'
import Layout from './pages/layout.jsx'
import App from './pages/App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<App />} />
          <Route path='/day/:date' element={<DayDetail />} />
          <Route path='*' element={<p>Page not found</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
