import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import TimelineList from './pages/TimelineList.jsx'
import Timeline from './pages/Timeline.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<TimelineList />} />
          <Route path="/timelines/:timelineId" element={<Timeline />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
