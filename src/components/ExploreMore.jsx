import React from 'react';
import rect21 from '../assets/images/Rectangle 21.png';
import rect22 from '../assets/images/Rectangle 22.png';
import rect23 from '../assets/images/Rectangle 23.png';
import rect24 from '../assets/images/Rectangle 24.png';
import rect25 from '../assets/images/Rectangle 25.png';

export default function ExploreMore() {
  const images = [
    rect21, rect25, rect22, rect23, rect24, rect25, rect21, rect22
  ];

  return (
    <section className="my-5">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="explore-more display-3 fw-medium mt-5">
              Explore More
            </div>
            <div className="menu text-center mt-5">
              <ul>
                <li>Cake</li>
                <li>Muffins</li>
                <li>Croissant</li>
                <li>Bread</li>
                <li>Tart</li>
                <li>Favorite</li>
              </ul>
            </div>
            <hr />
          </div>
        </div>
        <div className="row mt-5 g-3">
          {images.map((imgSrc, index) => (
            <div key={index} className="col-lg-3 col-md-4 col-sm-6 col-12 text-center">
              <img src={imgSrc} className="img-fluid" alt={`Explore ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
