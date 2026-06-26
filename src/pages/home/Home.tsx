import Footer from "../../components/footer/Footer"
import Header from "../../components/header/Header"
import HomeComponent from "../../components/homeComponent/HomeComponent"

function Home() {

  return (
    <>
    <div className="home-bg">
    <Header/>
    <HomeComponent/>
    <Footer/>
    </div>
    </>
  )
}

export default Home