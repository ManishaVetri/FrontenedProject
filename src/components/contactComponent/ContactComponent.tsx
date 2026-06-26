import './ContactComponent.css'
function ContactComponent() {

    return (
        <>
            <div className="container contact-theme">
                <div className="contact-header text-center">
                    {/* <p className="contact-top-text">LUXURY CAR SHOWROOM</p> */}
                    <h1 className="contact-title fw-normal mt-5 fs-2">To Contact us</h1>
                    <p className="contact-subtitle">
                        To Contact us for enquiries or to order please contact us. </p>
                </div>
                <div className="row g-4 align-items-stretch ">
                    <div className="col-lg-4 card mt-5 card-theme ">
                        <div className="contact-info-box h-100 ">
                            <h3 className="contact-box-title py-3 fs-3">Shop Details</h3>
                            <div className="contact-info-item">
                                {/* <span className="contact-icon">📍</span> */}
                                <h5>📍Address</h5>
                                <div>

                                    <p>Poonamallee, Chennai, Tamil Nadu</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                {/* <span className="contact-icon">📞</span> */}
                                <div>
                                    <h5>📞Phone</h5>
                                    <p>+91 1234567890</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                {/* <span className="contact-icon">📧</span> */}
                                <div>
                                    <h5>📧Email</h5>
                                    <p>auraearrings@gmail.com</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                {/* <span className="contact-icon">⏰</span> */}
                                <div>
                                    <h5>⏰Working Hours</h5>
                                    <p>Mon - Sat : 9.00 AM - 8.00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                         <div className="col-lg-7 ms-5 card mt-5 card-theme">
                            <div className="contact-form-box h-100">
                                <h3 className="contact-box-title mt-3 fs-3 fw-normal">Send Us a Message</h3>
                                <form>
                                    <div className="row">
                                        <div className="col-md-6 mb-3 mt-3">
                                            <label className="contact-label mt-3">Full Name</label>
                                            <input
                                                placeholder="Enter your full name"
                                                className="form-control contact-input"

                                                type="text"
                                                value=""
                                                name="name"
                                            />
                                        </div>
                                        {/* <div className="col-md-6 mb-3">
                                        <label className="contact-label">Email Address</label>
                                        <input
                                            placeholder="Enter your email"
                                            className="form-control contact-input"
                                           
                                            type="email"
                                            value=""
                                            name="email"
                                        />
                                    </div> */}
                                        <div className="col-md-6 mb-3 mt-3">
                                            <label className="contact-label mt-3">Phone Number</label>
                                            <input
                                                placeholder="Enter your phone number"
                                                className="form-control contact-input"

                                                type="text"
                                                value=""
                                                name="phone"
                                            />
                                        </div>

                                        {/* <div className="col-md-6 mb-3">
                                        <label className="contact-label">City</label>
                                        <input
                                            placeholder="Enter your city"
                                            className="form-control contact-input"
                                           
                                            type="text"
                                            value=""
                                            name="city"
                                        />
                                    </div> */}
                                        <div className="col-12 mb-3">
                                            <label className="contact-label">Subject</label>
                                            <input
                                                placeholder="Enter subject"
                                                className="form-control contact-input"

                                                type="text"
                                                value=""
                                                name="subject"
                                            />
                                        </div>

                                        <div className="col-12 mb-4">
                                            <label className="contact-label">Message</label>
                                            <textarea
                                                name="message"
                                                placeholder="Write your message here..."
                                                className="form-control contact-textarea"
                                            // rows="6"
                                            // required=""
                                            ></textarea>
                                        </div>

                                    </div>
                                    <button type="submit" className="contact-btn mb-5 btn-color">Send Message</button>
                                </form>
                            </div>
                        </div>

                    </div>

                </div>
            
            </>
            )
}

            export default ContactComponent