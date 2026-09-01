import React from 'react';
import product1 from '../assets/images/product 1.png';
import product2 from '../assets/images/product 2.png';
import product3 from '../assets/images/product 3.png';
import product4 from '../assets/images/product 4.png';
import product5 from '../assets/images/product 5.png';
import product6 from '../assets/images/product 6.png';

export default function TopProducts() {
  const products = [
    product1, product2, product3, product4, product5, product6, product1, product2
  ];

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="text-center top-product-heading">Top Products</div>
          </div>
          {products.map((imgSrc, index) => (
            <div key={index} className="col-lg-3 col-md-4 col-sm-6 col-12">
              <div className="top-1">
                <div className="text-center">
                  <img src={imgSrc} className="img-fluid" alt={`Product ${index + 1}`} />
                </div>
                <div className="text-white justify-content-between px-3 mt-3">
                  <div className="fw-semibold">$40</div>
                  <i className="bi bi-info-circle"></i>
                </div>
                <div className="text-white justify-content-between px-3 mt-3 pb-3">
                  <div className="fw-semibold">Whole Grain Bread</div>
                  <button className="btn btn-primary">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
