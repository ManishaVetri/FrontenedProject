import AboutComponent from "../../components/aboutComponent/AboutComponent"
import Footer from "../../components/footer/Footer"
import Header from "../../components/header/Header"

function About() {

  return (
    <>
    <div  className="home-bg">
    <Header/>
        
        <AboutComponent/>
        <Footer/>
        </div>
        
    
    </>
  )
}

export default About