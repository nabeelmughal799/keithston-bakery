import React from 'react';
import logoChef from '../assets/images/logo.png.png';
import recent1 from '../assets/images/Rectangle 157.png';
import recent2 from '../assets/images/Rectangle 158.png';

export default function Footer() {
  return (
    <section className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4 col-6 col-sm-4 col-12 mt-4 footer-logo">
            <img src={logoChef} className="" alt="Chef Logo" />
          </div>
          <div className="col-md-3 col-sm-3 col-3 mt-4 follow d-flex justify-content-center align-items-center"> Follow US</div>
          <div className="col-md-5 col-4 mt-4">
            <div className="footer-header d-flex align-items-center justify-content-between h-100">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-pinterest"></i>
              <i className="bi bi-whatsapp"></i>
              <i className="bi bi-instagram"></i>
            </div>
          </div>
        </div>
        <hr className="footer-hr border-2" />
        <div className="row footer-bottom mt-5">
          <div className="col-12 col-sm-6 col-md-4">
            <span className="footer-headings">About Us</span>
            <ul>
              <li>(456) 789-12301</li>
              <li>info@modrino.co.uk</li>
              <li>South 13th street</li>
              <li>New york America</li>
            </ul>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <span className="footer-headings">Explore</span>
            <ul>
              <li>Home</li>
              <li>Blog</li>
              <li>Contact Us</li>
              <li>Services</li>
            </ul>
          </div>
          <div className="col-12 col-sm-6 col-md-5">
            <span className="footer-headings text-center">Recent News</span>
            <div className="d-flex mt-3">
              <div><img src={recent1} alt="Recent News 1" /></div>
              <div className="text-white ms-3 date-section"> <p className="date">June 14,2024</p>Puff pastry bliss.</div>
            </div>
            <div className="d-flex mt-3">
              <div><img src={recent2} alt="Recent News 2" /></div>
              <div className="text-white ms-3 date-section"> <p className="date">June 14,2024</p>Puff pastry bliss.</div>
            </div>
          </div>
          <div className="col-12 rights-reserved text-center my-5">© 2024 Bake House. All rights reserved</div>
        </div>
      </div>
    </section>
  );
}
