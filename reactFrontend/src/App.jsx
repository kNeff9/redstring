import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar.jsx'

/** Layout shared by every page: the 3D navbar with the page below it. */
export function App() {
  return (
    <div className="app">
      <Navbar />
      <Outlet />
    </div>
  )
}

export default App
