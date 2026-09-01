import React from 'react';

export default function AboutUs() {
  return (
    <section className="about-sec-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-4 col-lg-6 col-md-8 col-sm-12 text-center py-4 d-flex justify-content-center">
            <div className="about-sec-wrapper my-5">
              <div className="h-about-section display-3 text-white">About Us</div>
              <div className="about-sec-para mt-4">Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis.</div>
              <button className="btn btn-primary px-4 py-2 mt-4">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
