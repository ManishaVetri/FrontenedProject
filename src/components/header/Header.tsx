import { Link } from 'react-router-dom'
import elogo from '../../assets/logof.jfif'
import './Header.css'
function Header() {

    return (
        <>
        <div className="container-fluid "> 
            <header className="d-flex flex-wrap justify-content-center me-md-auto mb-2 border-bottom home-bg p-2 ">
                <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none">

                    {/* <svg className="bi me-2" width="40" height="32" aria-hidden="true"> */}
                    {/* <use xlink:href="#bootstrap"></use></svg> */}
                   
                    <img className="bi me-2 logo" width="100" height="70" aria-hidden="true" src={elogo} alt="Company Logo" />
                    <span className="fs-3 txt-color font-fam1">AURA Earrings</span>
                </a>
                <ul className="nav nav-pills mt-3 ">
                    <li className="nav-item"><Link to="/" className="nav-link fs-6 me-2 txt-color font-fam1">Home</Link></li>
                    <li className="nav-item"><Link to="/earrings"className="nav-link fs-6 me-2 txt-color font-fam1">Earrings</Link></li>
                    {/* <li className="nav-item"><a href="#" className="nav-link">Service</a></li>  */}
                    <li className="nav-item"><Link to="/about" className="nav-link fs-6 me-2 txt-color font-fam1">About</Link></li>
                    <li className="nav-item"><Link to="/contact" className="nav-link fs-6 me-5 txt-color font-fam1">Contact</Link></li>
                </ul> 
                </header> 
                </div>

        </>
    )
}

export default Header
