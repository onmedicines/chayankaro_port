import React from "react";
import ChooseService from "../../Assets/choose-service.svg";
import SelectProvider from "../../Assets/select-provider.svg";
import BookAndRelax from "../../Assets/book-relax.svg";
import "./Work.css";

const workInfoData = [
  {
    image: ChooseService,
    title: "Choose a Service",
    text: "Pick from a wide range of home and beauty services, tailored to your needs.",
  },
  {
    image: SelectProvider,
    title: "Select Your Provider",
    text: "Browse verified professionals, check ratings, and select the best fit for you.",
  },
  {
    image: BookAndRelax,
    title: "Book & Relax",
    text: "Schedule your service at your convenience and enjoy a hassle-free experience.",
  },
];

const Work = () => {
  return (
    <div className="work-section-wrapper" id="work">
      <div className="work-section-top">
        <h2 className="primary-heading">How does this work?</h2>
        <p className="primary-text">
          At{" "}
          <a
            href="https://chayankaro.com/"
            className="primary-link"
            target="_blank"
            rel="noreferrer"
          >
            chayankaro.com
          </a>
          , booking a service is simple, transparent, and stress-free. We
          empower you to choose exactly what you need — with the right
          professional — at your convenience. Enjoy trusted services, seamless
          booking, and complete peace of mind, all from the comfort of your
          home.
        </p>
      </div>

      <div className="work-section-bottom">
        {workInfoData.map((data, index) => (
          <div className="work-card" key={index}>
            <div className="work-icon-wrapper">
              <img src={data.image} alt={data.title} className="work-icon" />
            </div>
            <div className="work-card-content">
              <h3>{data.title}</h3>
              <p>{data.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
