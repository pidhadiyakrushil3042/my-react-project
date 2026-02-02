import "./booking.css";
import { Link } from 'react-router-dom';
import Img13 from "../assets/image-13.png";

function Booking() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <Link to="/" className="logo">Noble Finances</Link>
        <nav className="nav-links">
          <Link to="/">Services</Link>       
          <Link to="/booking" className="btn">Book an appointment</Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-box">
          {/* LEFT */}
          <div className="hero-left">
            <img src={Img13} alt="Clock" />
          </div>

          {/* RIGHT */}
          <div className="hero-right">
            <h1>Book an<br />appointment now</h1>
            <p>Serving individuals and small businesses since 1987</p>
            <button className="btn dark">Contact Us</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <Link to="/" className="logo">Noble Finances</Link>
          <p>Services</p>
          <Link to="/booking" className="btn light">Book An Appointment</Link>
        </div>

        <div className="footer-bottom">
          <p>Financial Clarity You Can Trust</p>
          <p>Trusted financial guidance for every stage of life and business since 1987</p>
          <p>© 2025 All Rights Reserved</p>
        </div>
      </footer>
    </>
  );
}

export default Booking;
