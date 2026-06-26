import ContactComponent from "../../components/contactComponent/ContactComponent"
import Footer from "../../components/footer/Footer"
import Header from "../../components/header/Header"

function Contact() {

  return (
    <>
    <div className="home-bg">
    <Header/>
    <ContactComponent/>
    <Footer/>
    </div>
    </>
  )
}

export default Contact