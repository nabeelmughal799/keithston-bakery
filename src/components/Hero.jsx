import React from 'react';

export default function Hero() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-5 col-12 text-lg-start text-center d-flex flex-column justify-content-center vh-100">
          <div className="h-sub-heading">Delicious Cafe</div>
          <div className="display-2 text-white h-heading">Sweet Treats,Perfect Eats</div>
          <div className="mt-4">
            <button className="btn btn-primary px-4 py-2 me-3">Shop Now</button>
            <a href="#" className="h-learn-more">Learn More<i className="bi bi-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}
