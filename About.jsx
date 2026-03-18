import React from "react";

function About() {
  return (
    <div className="page-section container">
      <div className="about-box">
        <h1 className="mb-4">About Paradis Hotel</h1>
        <p>
          Paradis Hotel is a modern hospitality destination created to provide guests
          with comfort, luxury, and excellent customer service.
        </p>

        <p>
          Our hotel is designed for travelers, couples, families, and business guests
          who want a peaceful and elegant place to stay.
        </p>

        <p>
          We focus on clean rooms, quality food, strong security, and memorable guest
          experiences. At Paradis, your satisfaction is our priority.
        </p>

        <div className="row mt-4 g-4">
          <div className="col-md-6">
            <div className="mini-info-box">
              <h4>Our Mission</h4>
              <p>
                To deliver outstanding hotel services with comfort, class, and care.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="mini-info-box">
              <h4>Our Vision</h4>
              <p>
                To become one of the most trusted and admired hotels for hospitality excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;