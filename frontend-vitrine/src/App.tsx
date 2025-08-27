import './App.css'
import ContactSection from './components/sections/ContactSection'
import Testimonials from './components/sections/Testimonials'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MerchantForm from './pages/MerchantForm'

function App() {
  return (
    <>
     <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formulaire" element={<MerchantForm />} />
        </Routes>
        <Testimonials/>
        <ContactSection/>
        <Footer/>
    </Router>
    </>
  )
}

export default App
