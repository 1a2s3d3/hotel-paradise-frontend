import React from "react";

function Service() {
  return (
    <div className="page-section container">
      <div className="section-title text-center text-white mb-5">
        <h1>Our Services</h1>
        <p>We provide quality hotel services that make every stay enjoyable.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card paradis-card h-100 text-center">
            <div className="card-body">
              <h4>24/7 Reception</h4>
              <p>Friendly staff available all day and night for support.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card paradis-card h-100 text-center">
            <div className="card-body">
              <h4>Room Service</h4>
              <p>Quick delivery of meals and essentials directly to your room.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card paradis-card h-100 text-center">
            <div className="card-body">
              <h4>Free Wi-Fi</h4>
              <p>Fast internet connection for work, streaming, and communication.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card paradis-card h-100 text-center">
            <div className="card-body">
              <h4>Restaurant</h4>
              <p>Enjoy delicious meals and refreshing drinks in our dining area.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;