import { Link } from 'react-router-dom';
import "./book.css";
import Img7 from "../assets/image-7.png";
import Img8 from "../assets/image-8.png";
import Img9 from "../assets/image-9.png";
import Img10 from "../assets/image-10.png";
import Img11 from "../assets/image-11.png";
import Img12 from "../assets/image-12.png";

function Book() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            Your Financial<br />
            Journey, Clearly<br />
            Defined
          </h1>

          <p>
            Trusted financial guidance for every stage of life and business since 1987
          </p>

<Link to="/booking" className="btn">
  Connect with our experts
</Link>
        </div>

        <div className="hero-right">
          <img src={Img7} alt="Finance Illustration" />
        </div>
      </section>

      {/* CITY IMAGE SECTION */}
      <section className="city">
        <img src={Img8} alt="City View" />
      </section>

      {/* ONBOARDING SECTION */}
      <section className="onboarding">
        <div className="header">
          <span className="small-title">How it works</span>
          <h1>A simple onboarding</h1>
          <p>Serving individuals and small businesses since 1987</p>
        </div>

        {/* STEP 1 */}
        <div className="step">
          <div className="step-left">
            <span className="number">1</span>
            <div className="text">
              <h3>Our tax advisors write you a plan</h3>
              <p>
                Accurately prepare and file personal and business tax returns
                to maximize deductions and ensure compliance.
              </p>
            </div>
          </div>
          <div className="step-right">
            <img src={Img9} alt="Pencil" />
          </div>
        </div>

        {/* STEP 2 */}
        <div className="step">
          <div className="step-left">
            <span className="number">2</span>
            <div className="text">
              <h3>Onboard us to your finances</h3>
              <p>
                Offer expert guidance and representation to resolve tax audits
                and disputes with confidence.
              </p>
            </div>
          </div>
          <div className="step-right">
            <img src={Img10} alt="Money" />
          </div>
        </div>

        {/* STEP 3 */}
        <div className="step">
          <div className="step-left">
            <span className="number">3</span>
            <div className="text">
              <h3>We solve the rest</h3>
              <p>
                Maintain organized financial records and provide clear reports
                to support business growth and financial health.
              </p>
            </div>
          </div>
          <div className="step-right">
            <img src={Img11} alt="Cube" />
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="philosophy">
        <span className="small-title">Philosophy</span>
        <h1>We believe:</h1>

        <div className="belief-box">
          <span className="num">01</span>
          <p>
            In empowering individuals and small businesses with the knowledge
            and tools they need to achieve lasting financial confidence.
          </p>
        </div>

        <div className="belief-box">
          <span className="num">02</span>
          <p>
            That personalized, trusted guidance, built on decades of experience,
            is the foundation of a successful financial partnership.
          </p>
        </div>

        <div className="belief-box">
          <span className="num">03</span>
          <p>
            In simplifying complex financial matters, providing clear, actionable
            strategies that pave the way for your financial well-being.
          </p>
        </div>
      </section>

      {/* TAX SECTION */}
      <section className="tax-section">
        <div className="tax-left">
          <h1>
            Say goodbye to<br />
            taxes of the past
          </h1>

          <Link to="/booking" className="btn">
  Connect with our experts
</Link>

        </div>

        <div className="tax-right">
          <img src={Img12} alt="Calculator" />
        </div>
      </section>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Noble Finances</div>

        <div className="nav-right">
          <a href="#" className="link">Services</a>
<Link to="/booking" className="btn">
  Book an appointment
</Link>
        </div>
      </nav>

      {/* DARK SECTION */}
      <section className="dark-section">
        {/* TOP BAR */}
        <div className="top-bar">
          <div className="logo">Noble Finances</div>

          <div className="center-link">Services</div>

<Link to="/booking" className="btn">
  Book An Appointment
</Link>
        </div>

        {/* BOTTOM TEXT */}
        <div className="bottom-bar">
          <div className="left-text">
            <strong>Financial Clarity You Can Trust</strong><br />
            Trusted financial guidance for every stage of life and business since 1987
          </div>

          <div className="center-text">
            © 2025 All Rights Reserved
          </div>
        </div>
      </section>
    </>
  );
}

export default Book;
