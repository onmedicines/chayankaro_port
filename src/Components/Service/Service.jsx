import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { serviceData } from "../../Constants/ServiceData";
import "./Service.css";

const ServiceAccordion = () => {
  const [expanded, setExpanded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(serviceData[0].image);

  const handleChange = (panel, image) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
    if (isExpanded) {
      setSelectedImage(image);
    }
  };

  return (
    <div className="service-wrapper" id="services">
      <div className="service-header">
        <h2 className="primary-heading">Services We Offer</h2>
        <p className="primary-text">
          We offer a wide range of services to meet your needs. Whether you need
          home repair, beauty services, pest control, or carpentry, we have you
          covered.
        </p>
      </div>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, p: 4 }}>
        {/* Left: Image */}
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <img
            src={selectedImage}
            alt="Selected Service"
            style={{
              width: "100%",
              borderRadius: "12px",
              objectFit: "cover",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          />
        </Box>

        {/* Right: Title + Description + Accordions */}
        <Box
          sx={{
            flex: 2,
            minWidth: 300,
            borderRadius: 50,
            marginTop: "10px",
          }}
        >
          {serviceData.map((data, index) => (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`, data.image)}
              sx={{
                mb: 2,
                padding: "10px",
                boxShadow: "0 4px 12px rgba(255, 165, 0, 0.4)",
                transition: "box-shadow 0.3s ease-in-out",
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box>
                  <Typography variant="subtitle1" style={{ fontWeight: 600 }}>
                    {data.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {data.text}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    color: "#ff7a00",
                    borderBottom: "2px solid #ffb366",
                    pb: 0.5,
                    mb: 2,
                    letterSpacing: "0.5px",
                    textAlign: "left",
                    display: "inline-block", // This is key
                  }}
                >
                  Service we offer you
                </Typography>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "1.2rem",
                    textAlign: "left",
                  }}
                >
                  {data.backSide.map((item, i) => (
                    <li key={i}>
                      <Typography variant="body2">{item}</Typography>
                    </li>
                  ))}
                </ul>
              </AccordionDetails>
              {/* <AccordionDetails>
                <Box sx={{ textAlign: "left" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      fontSize: "1.1rem",
                      color: "#ff7a00",
                      borderBottom: "2px solid #ffb366",
                      pb: 0.5,
                      mb: 2,
                      letterSpacing: "0.5px",
                      display: "inline-block",
                    }}
                  >
                    Service we offer you
                  </Typography>
                </Box>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "1.2rem",
                    textAlign: "left",
                  }}
                >
                  {data.backSide.map((item, i) => (
                    <li key={i}>
                      <Typography variant="body2">{item}</Typography>
                    </li>
                  ))}
                </ul>
              </AccordionDetails> */}
            </Accordion>
          ))}
        </Box>
      </Box>
    </div>
  );
};

export default ServiceAccordion;
