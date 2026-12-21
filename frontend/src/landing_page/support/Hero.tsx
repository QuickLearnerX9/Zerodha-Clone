import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-5" id="supportWrapper">
          <h4 className="fw-normal m-0">Support Portal</h4>
          <a href="#" className="support-link">
            Track Tickets
          </a>
        </div>

        <div className="row g-5">
          <div className="col-12 col-md-7">
            <h1 className="fs-4 fw-normal lh-base mb-4">
              Search for an answer or browse help topics to create a ticket
            </h1>

            <div className="support-search mb-3">
              <input
                type="text"
                placeholder="Eg: how do i activate F&O, why is my order getting rejected ..."
                className="form-control"
              />
              <i
                className="fa-solid fa-magnifying-glass search-icon"
                aria-hidden="true"
              ></i>
            </div>

            <div className="d-flex flex-wrap gap-3 support-quick-links">
              <a href="#">Track account opening</a>
              <a href="#">Track segment activation</a>
              <a href="#">Intraday margins</a>
              <a href="#">Kite user manual</a>
            </div>
          </div>

          <div className="col-12 col-md-5">
            <h2 className="fs-4 fw-normal mb-3">Featured</h2>
            <ol className="support-featured">
              <li className="mb-3">
                <a href="#">Current Takeovers and Delisting - January 2024</a>
              </li>
              <li>
                <a href="#">Latest Intraday leverages - MIS &amp; CO</a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;