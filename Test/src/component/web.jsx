import "./web.css";
import { Link } from 'react-router-dom';
import Hero from "../assets/Image.png";
import Img1 from "../assets/image-1.png";
import Img2 from "../assets/image-2.png";
import Img3 from "../assets/image-3.png";
import Img4 from "../assets/image-4.png";
import Img5 from "../assets/Image-5.png";

function Web() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo">Noble Finances</div>
        <div className="nav-links"> 
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/book" className="btn-primary">Book an appointment</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Financial Clarity You <br /> Can Trust
          </h1>
          <p>
            Trusted financial guidance for every stage of life and business since 1987
          </p>
          <Link to="/book" className="btn-primary">Connect with our experts</Link>
        </div>  

        <div className="hero-img">
          <img src={Hero} alt="Globe" />
        </div>
      </section>

      {/* SERVICES INTRO */}
      <section className="services">
        <p className="small-title">Services</p>
        <h2>
          Let us handle the numbers,
          <br />
          so you can handle your success.
        </h2>
        <p>Serving individuals and small businesses since 1987</p>
        <Link to="/book" className="btn-primary">Schedule a call</Link>
      </section>

      {/* SERVICE CARDS */}
      <section className="service-cards">
        <div className="service-card">
          <div className="service-text">
            <h3>Tax Preparation & Filing</h3>
            <p>Accurately prepare and file personal and business tax returns.</p>
            <div className="service-tags">
              <span>1099 taxes</span>
              <span>Dependents</span>
              <span>Trust Taxes</span>
            </div>
          </div>
          <div className="service-img">
            <img src={Img1} alt="" />
          </div>
        </div>

        <div className="service-card right-card">
          <div className="service-img">
            <img src={Img2} alt="" />
          </div>
          <div className="service-text">
            <h3>IRS Audit Assistance</h3>
            <p>Expert guidance and representation to resolve tax audits.</p>
            <div className="service-tags">
              <span>Audits</span>
              <span>Compliance</span>
              <span>Legal Help</span>
            </div>
          </div>
        </div>

        <div className="service-card">
          <div className="service-text">
            <h3>Bookkeeping & Accounting</h3>
            <p>Organized financial records to support business growth.</p>
            <div className="service-tags">
              <span>Reports</span>
              <span>Invoices</span>
              <span>Payroll</span>
            </div>
          </div>
          <div className="service-img">
            <img src={Img3} alt="" />
          </div>
        </div>

        <div className="break-image">
          <img src={Img4} className="full-image" alt="Break" />
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section">
        <h1>Hear From Our Happy Clients</h1>
        <div className="testimonial-wrapper">
          <div className="testimonial-left">
            <div className="job active">
              <p>Graphic Designer</p>
              <span>Ontario, Canada</span>
            </div>
            <div className="job">
              <p>Photographer</p>
              <span>Ontario, Canada</span>
            </div>
            <div className="job">
              <p>Stylist</p>
              <span>Austin, Texas</span>
            </div>
          </div>

          <div className="testimonial-line"></div>

          <div className="testimonial-right">
            <p className="quote">
              "Managing my taxes as a freelancer used to be overwhelming,
              but Noble Finance made it effortless."
            </p>
            <div className="user">
              <img src={Img5} alt="User" />
              <span>Taylor M., 28 years old</span>
            </div>
          </div>
        </div>
      </section>

      {/* FINANCE */}
      <section className="finance-section">
        <div className="finance-top">
          <h1>
            Smart Finance for <br /> everyone
          </h1>
          <p className="finance-desc">
            At Noble Finance, we believe that financial confidence should be accessible to everyone.
          </p>
        </div>

        <div className="finance-cards">
          <div className="finance-card">
            <div className="finance-icon">💼</div>
            <h3>For Freelancers</h3>
            <span>Simplicity & Control</span>
            <p>Stay in charge of your income with smart tax strategies.</p>
          </div>

          <div className="finance-card">
            <div className="finance-icon">👨‍👩‍👧</div>
            <h3>For Families</h3>
            <span>Stability & Security</span>
            <p>Plan your future and manage household finances smoothly.</p>
          </div>

          <div className="finance-card">
            <div className="finance-icon">🏢</div>
            <h3>For Small Businesses</h3>
            <span>Growth & Support</span>
            <p>Spend less time on finances and more time scaling your business.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h1>We believe tax filing should be seamless and stress-free.</h1>
        <Link to="/book" className="cta-btn">Connect with our experts</Link>
      </section>

      {/* FOOTER */}
      <footer className="footer"> 
        <div className="footer-top">
          <h3>Noble Finances</h3>
          <p>Services</p>
          <Link to="/book" className="btn-primary">Book an appointment</Link>
        </div>
        <div className="footer-bottom">
          <p>Financial Clarity You Can Trust</p>
          <p>Trusted financial guidance since 1987</p>
          <p>© 2025 All Rights Reserved</p>
        </div>
      </footer>
    </>
  );
}

export default Web;