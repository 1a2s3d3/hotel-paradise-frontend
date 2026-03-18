import React from "react";

function Category() {
  return (
    <div className="page-section container">
      <div className="section-title text-center text-white mb-5">
        <h1>Room Categories</h1>
        <p>Choose the room type that matches your lifestyle and budget.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body">
              <h3 className="card-title">Standard Room</h3>
              <p className="card-text">
                A simple and comfortable room with essential amenities for a pleasant stay.
              </p>
              <h5 className="text-success">₦25,000 / night</h5>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body">
              <h3 className="card-title">Deluxe Room</h3>
              <p className="card-text">
                A stylish room with more space, better views, and premium comfort.
              </p>
              <h5 className="text-success">₦45,000 / night</h5>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card paradis-card h-100">
            <div className="card-body">
              <h3 className="card-title">Executive Suite</h3>
              <p className="card-text">
                A luxurious suite offering premium relaxation, elegance, and top-class service.
              </p>
              <h5 className="text-success">₦80,000 / night</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;