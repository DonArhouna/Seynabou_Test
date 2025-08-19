import './App.css'
import ContactSection from './components/sections/ContactSection'
import Testimonials from './components/sections/Testimonials'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
     <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Testimonials/>
        <ContactSection/>
        <Footer/>
    </Router>
    </>
  )
}

export default App
