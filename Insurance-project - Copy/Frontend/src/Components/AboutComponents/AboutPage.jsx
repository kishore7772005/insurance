import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const topCompanies = [
    "InsureTech General Insurance Ltd.",
    "New India Assurance Company Ltd.",
    "National Insurance Company Ltd.",
    "United India Insurance Company Ltd.",
    "Oriental Insurance Company Ltd.",
    "HDFC ERGO General Insurance Co. Ltd",
    "SBI General Insurance Company Ltd",
    "Star Health and Allied Insurance Co. Ltd",
    "Bharti AXA General Insurance Ltd",
    "IFFCO Tokio General Insurance Company"
  ];

  return (
    <div className="insuretech-container">

      {/* Hero Section */}
      <section className="hero-section text-center py-5 bg-primary text-white" data-aos="fade-up">
        <div className="container">
          <h1>InsureTech</h1>
          <p>Reliable Insurance Solutions for Health, Car, Bike, Travel & Home</p>
          <button className="btn btn-light btn-lg mt-3">Get Your Policy</button>
        </div>
      </section>

      {/* Overview Section */}
      <section className="overview-section py-5" data-aos="fade-right">
        <div className="container">
          <h2>About InsureTech</h2>
          <p>
            InsureTech is a modern private insurance provider in India, delivering innovative insurance solutions across Health, Car, Bike, Travel, and Home insurance. 
            Our company combines financial expertise with cutting-edge digital tools to make insurance fast, easy, and reliable.
          </p>
          <p>
            Founded in 2020, InsureTech has rapidly grown to serve thousands of customers, offering seamless online policy purchases, renewals, and instant claims settlement. 
            Our goal is to provide maximum protection with minimal hassle.
          </p>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="services-section py-5 text-center" data-aos="fade-left">
        <div className="container">
          <h2>Why Choose InsureTech?</h2>
          <div className="row g-4 mt-4">
            <div className="col-md-4">
              <div className="card p-3 service-card h-100">
                <h5>Quick Claims Settlement</h5>
                <p>Fast and efficient claims processing, including cashless options at partner hospitals.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 service-card h-100">
                <h5>Affordable Premiums</h5>
                <p>Customized plans at competitive prices to suit every customer’s needs.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 service-card h-100">
                <h5>Digital Convenience</h5>
                <p>Buy, renew, and manage your insurance policies online anytime, anywhere.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Plans Section */}
      <section className="plans-section py-5 text-center" data-aos="fade-up">
        <div className="container">
          <h2>Our Insurance Plans</h2>
          <div className="row g-4 mt-4">
            <div className="col-md-3">
              <div className="card p-3 plan-card h-100">
                <h5>Health Insurance</h5>
                <p>Coverage up to ₹50 Lakh with 5500+ network hospitals.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card p-3 plan-card h-100">
                <h5>Car Insurance</h5>
                <p>Comprehensive & Third-Party coverage for your vehicle.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card p-3 plan-card h-100">
                <h5>Bike Insurance</h5>
                <p>Protects your two-wheeler against accidents & damages.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card p-3 plan-card h-100">
                <h5>Home Insurance</h5>
                <p>Secures your home and belongings against unforeseen risks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policies & Coverage */}
      <section className="policies-section py-5" data-aos="fade-right">
        <div className="container">
          <h2>Policies & Coverage</h2>
          <p>We offer a wide range of insurance products catering to different customer needs:</p>
          <ul>
            <li><b>Health Insurance:</b> Individual & family plans, critical illness coverage, top-up & extra care plans.</li>
            <li><b>Car & Bike Insurance:</b> Third-party liability, comprehensive, and telematics-based usage plans.</li>
            <li><b>Home Insurance:</b> Protection for your property, household items, and valuables.</li>
            <li><b>Travel Insurance:</b> Domestic & international coverage for individuals, families, and senior citizens.</li>
            <li><b>Cyber & Commercial Insurance:</b> Protection for personal cyber risks and industrial/commercial operations.</li>
          </ul>
        </div>
      </section>

      {/* Online Services */}
      <section className="online-services py-5 text-center" data-aos="fade-left">
        <div className="container">
          <h2>Online Services</h2>
          <ul className="list-unstyled mt-3">
            <li>Buy and renew policies online instantly.</li>
            <li>Calculate premiums using our online tools.</li>
            <li>Download policy documents and forms digitally.</li>
            <li>24/7 customer support through website & mobile app.</li>
            <li>Get instant quotes and policy details online.</li>
          </ul>
        </div>
      </section>

      {/* Top 10 Companies */}
      <section className="top-companies-section py-5 text-center" data-aos="fade-up">
        <div className="container">
          <h2>Top 10 General Insurance Companies</h2>
          <ul className="list-group list-group-flush mt-4">
            {topCompanies.map((company, index) => (
              <li key={index} className="list-group-item">
                {index + 1}. {company}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section py-5 text-center" data-aos="fade-right">
        <div className="container">
          <h2>Contact Us</h2>
          <p>Email: info@insuretech.com | Phone: +91 12345 67890</p>
          <p>Address: A-4, 1st Floor, Tech Park, Newtown, Kolkata, West Bengal, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p>© 2025 InsureTech | All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default AboutPage;
