import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Signup from './components/SignUp'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import SectorWiseSharePrice from './components/SectorWiseSharePrice'
import Portfolio from './components/Portfolio'
function App() {
  
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sector-wise-share-price" element={<SectorWiseSharePrice />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </>
  )
}

export default App