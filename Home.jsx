import React from "react";

function Home() {
  return (
    <div className="page-section container">
      <div className="hero-box text-white text-center">
        <h1 className="display-4 fw-bold">Welcome to Paradis Hotel</h1>
        <p className="lead mt-3">
          Experience luxury, comfort, and unforgettable hospitality in a beautiful environment.
        </p>
        <button className="btn btn-warning btn-lg mt-3">Book Your Stay</button>
      </div>

      <div className="row mt-5 g-4">
        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body text-center">
              <h3>Luxury Rooms</h3>
              <p>
                Enjoy elegant and spacious rooms designed for comfort and relaxation.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body text-center">
              <h3>Delicious Meals</h3>
              <p>
                Taste freshly prepared local and international dishes from our expert chefs.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body text-center">
              <h3>Peaceful Environment</h3>
              <p>
                Relax in a calm and beautiful atmosphere perfect for rest and vacation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;