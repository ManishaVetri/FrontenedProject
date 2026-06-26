import { Link } from "react-router-dom"
// import feature1 from '../../assets/earrings/feature1.jfif'
import './AboutComponent.css'
function AboutComponent() {

    return (
        <>
            <div className="container px-4 mt-5 mb-2 ">
                <h2 className=" fw-normal about-theme ">About Us</h2>
                <p className="fw-normal fs-6 border-bottom about-theme">Elegant designs, timeless beauty, and affordable luxury.</p>
                <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
                    <div className="col d-flex flex-column align-items-start gap-2  ">
                        <h2 className="fw-normal about-theme"  >Why Choose Aura Earrings?</h2>
                        <p className="about-theme ">
                            At Aura Earrings, every piece is crafted to celebrate elegance, beauty, and individuality. Whether you're dressing for a festive occasion, a wedding, or your everyday style, our carefully curated collection offers timeless designs that make every moment shine. Discover earrings that blend tradition, craftsmanship, and modern sophistication.
                        </p>
                        <Link to="/earrings">
                            <div className="mr-5">
                                {/* <a href="#" className="btn btn-secondary btn-lg ">Explore Collections</a> */}
                                <button>
                                    <span className="shadow"></span>
                                    <span className="edge"></span>
                                    <span className="front text"> Explore Collections
                                    </span>
                                </button>
                            </div>
                        </Link>
                    </div>
                    <div className="col about-theme ">
                        <div className="row row-cols-1 row-cols-sm-2 g-4">
                            <div className="col d-flex flex-column gap-2">
                                {/* <img src={feature1} className="bi rounded-3 px-3" width="150em" height="150em" aria-hidden="true"/> */}
                                {/* <use xlink:href="#collection"></use> */}


                                <h4 className="fw-normal mb-0 text-body-emphasis">💎 Premium Quality</h4>
                                <p className="text-body-secondary">Crafted with high-quality materials and exquisite attention to detail for lasting elegance.</p>
                            </div>
                            <div className="col d-flex flex-column gap-2">
                                <div
                                    className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                                >
                                    {/* <svg className="bi" width="1em" height="1em" aria-hidden="true">
                            {/* <use xlink:href="#gear-fill"></use> */}

                                </div>
                                <h4 className="fw-normal mb-0 text-body-emphasis">🌸 Elegant Designs</h4>
                                <p className="text-body-secondary">Beautifully designed earrings that blend timeless charm with modern fashion.</p>
                            </div>
                            <div className="col d-flex flex-column gap-2">
                                <div
                                    className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                                >
                                    {/* <svg className="bi" width="1em" height="1em" aria-hidden="true">
                            
                        </svg> */}
                                </div>
                                <h4 className="fw-normal mb-0 text-body-emphasis">🎁 Perfect Gift Choice</h4>
                                <p className="text-body-secondary">Celebrate birthdays, anniversaries, weddings, and special moments with earrings that create lasting memories.</p>
                            </div>
                            <div className="col d-flex flex-column gap-2">
                                <div
                                    className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                                >
                                    {/* <svg className="bi" width="1em" height="1em" aria-hidden="true">
                            {/* <use xlink:href="#table"></use> */}

                                </div>
                                <h4 className="fw-normal mb-0 text-body-emphasis">✨ Affordable Luxury</h4>
                                <p className="text-body-secondary">Experience the charm of premium jewelry with designs that combine luxury, quality, and value.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>
    )
}

export default AboutComponent