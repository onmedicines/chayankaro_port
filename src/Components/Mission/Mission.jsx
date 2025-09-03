import React from "react";
import missionImage from "../../Assets/mission-left.png";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import CancelIcon from "@mui/icons-material/Cancel";
import { Button } from "@mui/material";
import "./Mission.css";

const Mission = () => {
  const redirectToPage = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mission-container">
      <div className="mission-image-container">
        <img
          src={missionImage}
          alt="Mission Illustration"
          height={300}
          width={300}
        />
      </div>
      <div className="mission-text-container">
        <h2 className="primary-heading">Our mission</h2>
        <p className="primary-text">
          To bring trust, transparency, and choice into every home service
          experience in India – starting right here.
        </p>
        <ul className="mission-feature-list">
          <li>
            <CheckCircleIcon />
            Trusted Experts
          </li>
          <li>
            <PersonIcon />
            Your choice expert
          </li>
          <li>
            <ThumbUpAltIcon />
            Easy Service
          </li>
          <li>
            <CancelIcon />
            No hidden charges
          </li>
        </ul>
        <Button
          variant="contained"
          className="mission-button"
          onClick={() => redirectToPage("https://wa.me/8299217231")}
        >
          Book your service today
        </Button>
      </div>
    </div>
  );
};

export default Mission;
