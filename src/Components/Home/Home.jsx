import React from "react";
import Navbar from "../Navbar";
import bannerBackground from "../../Assets/home-banner-background-new.png";
import { FiArrowRight } from "react-icons/fi";
import RotatingImages from "./RotateImage";
const Home = () => {
  const redirectToPage = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="home-container" id="home">
      <Navbar />
      <div className="home-banner-container">
        <div className="home-bannerImage-container">
          <img src={bannerBackground} alt="banner background" />
        </div>
        <div className="home-text-section">
          <h1 className="primary-heading" style={{ color: "#4c4c4c" }}>
            Trusted Home Services, <br />
            Your Choice, Our Expert
          </h1>
          <h2 style={{ color: "#e37d2c" }}>#AbChayanKaro</h2>
          <p className="primary-text">
            Seamless Services, Handpicked by You. From AC Repairs to Beauty &
            Wellness — Trust Only the Best. Zero Surprises. Pure Comfort.
          </p>
          <button
            className="secondary-button"
            style={{ maxWidth: "300px" }}
            onClick={() => redirectToPage("https://wa.me/8299217231")}
          >
            Book a Service <FiArrowRight />{" "}
          </button>
        </div>
        <div className="home-image-section">
          <RotatingImages />
        </div>
      </div>
    </div>
  );
};

export default Home;
