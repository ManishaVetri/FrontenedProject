
import earring9 from '../../assets/earrings/earring9.jfif'
import earring1 from '../../assets/earrings/earring1.jfif'
import earring15 from '../../assets/earrings/earring15.jfif'
import earrings17 from '../../assets/earrings/earring17.jfif'
import earring10 from '../../assets/earrings/earring10.jfif'
import carosel1 from '../../assets/earrings/carosel1.webp'
import carosel2 from '../../assets/earrings/carosel2.png'
import carosel5 from '../../assets/earrings/carosel5.png'
import { Link } from 'react-router-dom'
import './HomeComponent.css'

function HomeComponent() {

  return (
    <>
      {/* <div className="container col-xxl-8 px-4 py-5 imgbackground"> 
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
        <div className="col-10 col-sm-8 col-lg-6"> 
        <img src={logo} className="d-block mx-lg-auto img-fluid" alt="Bootstrap Themes" width="700" height="500" loading="lazy"/> </div> 
        <div className="col-lg-6"> 
            <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">Shine with Timeless Elegance</h1> 
            <p className="lead">At AURA Earrings, we create beautiful pieces that celebrate individuality and grace. Explore our curated collection of premium earrings crafted to complement every outfit and occasion.</p> 
            <div className="d-grid gap-2 d-md-flex justify-content-md-start"> 
            <button type="button" className="btn btn-primary btn-lg px-4 me-md-2">Shop Earrings</button>
            <button type="button" className="btn btn-outline-secondary btn-lg px-4">Learn More</button> 
            </div> </div> </div> </div> */}

      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={carosel1} className="d-block w-100" alt="..." style={{ height: "30rem" }} />
          </div>
          <div className="carousel-item">
            <img src={carosel2} className="d-block w-100" alt="..." style={{ height: "30rem" }} />
          </div>
          <div className="carousel-item">
            <img src={carosel5} className="d-block w-100" alt="..." style={{ height: "30rem" }} />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className='break1 py-3'></div>
      <div className='break1 home-bg  py-3 txt-color font-fam1'>
        <h6 className='fs-3 '> Our Collections</h6>
        <p className='fs-3'>Discover the Perfect Earrings for Every Occasion</p>
      </div>


      <div className="row mt-3 mb-3 home-bg txt-color p-5">
        <div className="col-lg-4">
          <img src={earring9} className="bd-placeholder-img rounded-circle" height="140" role="img" width="140" />
          {/* <title>Placeholder</title> */}
          <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
          <h2 className="fw-normal fs-3">Stylish</h2>
          <p>Elevate your look with earrings that blend modern trends and timeless elegance.</p>
          <p>
            <Link to="/earrings"><a className="btn btn-secondary" href="#">View Collections »</a></Link></p>
        </div>
        <div className="col-lg-4">
          <img src={earring1} className="bd-placeholder-img rounded-circle" height="140" role="img" width="140" />
          {/* <title>Placeholder</title> */}
          <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
          <h2 className="fw-normal fs-3">Traditional</h2>
          <p>Celebrate the beauty of tradition with intricately crafted earrings inspired by cultural heritage.</p>
          <p>
            <Link to="/earrings"><a className="btn btn-secondary" href="#">View Collections »</a></Link></p>
        </div>
        <div className="col-lg-4">
          <img src={earring15} className="bd-placeholder-img rounded-circle" height="140" role="img" width="140" />
          {/* <title>Placeholder</title> */}
          <rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect>
          <h2 className="fw-normal fs-3">Studs</h2>
          <p>Simple yet sophisticated, our stud earrings bring effortless elegance to your everyday style.</p> <p>
            <Link to="/earrings">
              <a className="btn btn-secondary" href="#">View Collections »</a></Link></p>

        </div>
      </div>

      <div className='break1 py-3'></div>
      <div className='text-color3 font-fam1'>
        <h2 className='fw-normal mb-5 mt-3'>Where Every Sparkle Has a Story!</h2>
      </div>

      <div className="row featurette mt-5 mb-5 txt-color p-5">
        <div className="col-md-7 order-md-2">
          <h2 className="featurette-heading fw-normal fs-3 lh-1 mt-5">
            Oh yeah, it’s that good. <span className="text-color2 fs-3">See for yourself.</span>
          </h2>
          <p className="lead mb-3">
            Discover handcrafted earrings designed to celebrate your unique style. From traditional jhumkas to modern statement pieces, our collection blends exquisite craftsmanship with unmatched beauty.
          </p>
          <h2 className="featurette-heading fw-normal fs-3 lh-1 mb-3">Premium Quality Materials</h2>
          <p className="lead">
            Crafted with care using high-quality stones, pearls, and elegant finishes for lasting shine.
          </p>
        </div>
        <div className="col-md-5 order-md-1">
          <img src={earring10}
            aria-label="Placeholder: 500x500"
            className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
            height="500"
            role="img"
            width="500"
          />
          {/* <title>Placeholder</title> */}
          <rect width="100%" height="100%" fill="var(--bs-secondary-bg)"></rect>
          <text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em"></text>

        </div>
      </div>

      <div className='break1 py-3'></div>

      <div className="row featurette mt-5 txt-color  p-5">
        <div className="col-md-7">
          <h2 className="featurette-heading fw-normal fs-3 lh-1 mt-5">
            New Collections! <span className="text-color2 fs-3">It’ll blow your mind.</span>
          </h2>
          <h2 className="featurette-heading fw-normal lh-1 mt-5 mb-3 fs-3">Perfect for Every Occasion</h2>
          <p className="lead">
            Whether it's a wedding, festive celebration, or everyday elegance, find the perfect pair to complete your look.
          </p>
          <h2 className="featurette-heading fw-normal lh-1 mt-5 fs-3 mb-3">Designed to Make You Shine</h2>
          <p className="lead">
            Each piece is thoughtfully created to add charm, confidence, and sophistication to every outfit.
          </p>
        </div>
        <div className="col-md-5">
          <img src={earrings17}
            className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
            height="500"
            role="img"
            width="500"
          />
          {/* <title>Placeholder</title> */}
          <rect width="100%" height="100%" fill="var(--bs-secondary-bg)"></rect>
          <text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em"></text>

        </div>
      </div>


    </>

  )
}

export default HomeComponent