import "bootstrap-icons/font/bootstrap-icons.css"
import instalogo from '../../assets/instagram.png'
import facelogo from '../../assets/facebook.png'
import globeicon from '../../assets/globe-solid.png'

function Footer() {

  return (
    <>
      <div className="container-fluid">
        <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
          <div className="col-md-4 d-flex align-items-center">
            <a href="/" className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1" aria-label="Bootstrap">
              <img src={globeicon} alt="Globe Icon" className="bi" width="24" height="24" aria-hidden="true" /></a>
            <span className="mb-3 mb-md-0 font-fam1 txt-color">© 2023 Company,Inc|Jewelry that speaks softly.</span>
          </div>
          <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
            <li className="ms-3"><a className="text-body-secondary" href="#" aria-label="Instagram">
              <img src={instalogo} alt="Instagram Logo" className="bi me-2" width="24" height="24" aria-hidden="true" /></a></li>
            <li className="ms-3"><a>
              <img src={facelogo} alt="Facebook Logo" className="bi me-2" width="24" height="24" aria-hidden="true" /></a></li>
          </ul>

        </footer>
      </div>

    </>
  )
}

export default Footer
