
import "./earring component.css"
import { earringsData } from "./earrings";





function EarringComponent() {

  return (
    <>
      {/* <div>
      <h5 className='earrings-card mt-3 fs-3'>Earrings Collection 
      </h5>
      <p className='earrings-card mb-5 fs-6'>Explore our exclusive collection of earrings</p>
    </div>
    <div className="card-container px-5 earrings-card">
  <div className="card "  style={{ width: "12rem" }}>
  <img src={earring1} className="card-img-top" alt="..."/>
  <div className="card-body ">
    <h5 className="card-title fs-6 ">Blue Jumkha</h5>
    <p className="card-text">₹250</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring2} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6"> Bow Pearl </h5>
    <p className="card-text">₹150</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring3} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Peacock </h5>
    <p className="card-text">₹300</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring4} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White Pearl </h5>
    <p className="card-text">₹180</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring5} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Pearl </h5>
    <p className="card-text">₹120</p>
    <a href="#" className="btn  btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring6} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White Jhumkha </h5>
    <p className="card-text">₹380</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring7} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Rosy</h5>
    <p className="card-text">₹220</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring13} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">GreenStone Jhumkha</h5>
    <p className="card-text">₹150</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring15} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White Stud</h5>
    <p className="card-text">₹110</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring16} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White light</h5>
    <p className="card-text">₹370</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring11} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Bow Ring </h5>
    <p className="card-text">₹150</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring12} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White Heart</h5>
    <p className="card-text">₹170</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring19} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Lotus</h5>
    <p className="card-text">₹350</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring8} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Trendy Bow</h5>
    <p className="card-text">₹200</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring14} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Bharanatyam</h5>
    <p className="card-text">₹450</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring10} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">Pink and white</h5>
    <p className="card-text">₹120</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring18} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">MultiColor</h5>
    <p className="card-text">₹175</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

<div className="card" style={{ width: "12rem" }}>
  <img src={earring17} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title fs-6">White Stone</h5>
    <p className="card-text">₹220</p>
    <a href="#" className="btn btn-txt">Add to cart</a>
  </div>
</div>

</div>
    
         */}

      <div>
        <h5 className="earrings-card mt-3 fs-3">
          Earrings Collection
        </h5>
        <p className="earrings-card mb-5 fs-6">
          Explore our exclusive collection of earrings
        </p>
      </div>

      <div className="card-container px-5 earrings-card">
        {earringsData.map((earring) => (
          <div
            key={earring.id}
            className="card"
            style={{ width: "12rem" }}
          >
            <img
              src={earring.image}
              className="card-img-top"
              alt={earring.name}
            />

            <div className="card-body">
              <h5 className="card-title fs-6">
                {earring.name}
              </h5>

              <p className="card-text">
                ₹{earring.price}
              </p>

              <button className="btn btn-txt">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

    </>
  )
}

export default EarringComponent