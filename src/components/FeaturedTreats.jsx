import React from 'react';
import treat1 from '../assets/images/Rectangle 153.png';
import treat2 from '../assets/images/Rectangle 154.png';
import treat3 from '../assets/images/Rectangle 156.png';

export default function FeaturedTreats() {
  const treats = [
    { name: 'Puff Pastry', price: '$8', img: treat1 },
    { name: 'Doughnuts', price: '$8', img: treat2 },
    { name: 'Brownies', price: '$8', img: treat3 },
    { name: 'Puff Pastry', price: '$8', img: treat1 },
  ];

  return (
    <section className="my-5">
      <div className="container">
        <div className="row">
          <div className="col-12 my-5">
            <div className="display-3 feature-treat text-center fw-medium">
              Featured Treats
            </div>
          </div>
          <div className="row mt-5 g-3">
            {treats.map((treat, index) => (
              <div key={index} className="col-lg-3 col-md-4 col-sm-6 col-12 text-center">
                <img src={treat.img} alt={treat.name} className="img-fluid" />
                <div className="d-flex justify-content-around fw-bold mt-3 fs-4">
                  <div>{treat.name}</div>
                  <div>{treat.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
