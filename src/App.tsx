
// import heroImg from './assets/hero.png'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/home/Home'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.js'
import Earrings from './pages/earrings/Earrings'
import About from './pages/about/About'
import Contact from './pages/contact/Contact'


function App() {

  return (
    <>
    <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/earrings" element={<Earrings />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
    </>
  )
}

export default App
