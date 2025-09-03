import React, { useState } from "react";
import { Snackbar, Alert } from "@mui/material";
import { motion } from "framer-motion";
import ContactImage from "../../Assets/contact.png"; // Replace with your image
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [openAlert, setOpenAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("success");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errors = {};

    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = "Phone must be 10 digits";
    }
    if (!formData.message.trim()) errors.message = "Message is required";

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      fetch(
        "https://script.google.com/macros/s/AKfycbwDwNbEHQGQ7jZkDgS-XZwFUAHyVtQgNIOIS-dBzf2bCowYai0YWiJ-1kjL6JNHei3HBw/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      )
        .then(() => {
          setFormData({ name: "", email: "", phone: "", message: "" });
          setAlertMessage("Message sent successfully!");
          setAlertSeverity("success");
          setOpenAlert(true);
        })
        .catch(() => {
          setAlertMessage("Something went wrong. Please try again.");
          setAlertSeverity("error");
          setOpenAlert(true);
        });
    }
  };

  return (
    <div className="contact-section" id="contacts">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="contact-header"
      >
        <h2 className="primary-heading" style={{ textAlign: "end" }}>
          Need Help?
        </h2>
        <p className="primary-subheading">
          Our team is here for you — send us a message anytime.
        </p>
      </motion.div>

      <div className="contact-content-wrapper">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="contact-image"
        >
          <img src={ContactImage} alt="Contact Chayan Karo" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="contact-form-wrapper"
        >
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${formErrors.name ? "error-border" : ""}`}
            />
            <div className="error-text">{formErrors.name || "\u00A0"}</div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${formErrors.email ? "error-border" : ""}`}
            />
            <div className="error-text">{formErrors.email || "\u00A0"}</div>

            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className={`form-input ${formErrors.phone ? "error-border" : ""}`}
            />
            <div className="error-text">{formErrors.phone || "\u00A0"}</div>

            <textarea
              name="message"
              placeholder="Your message"
              value={formData.message}
              onChange={handleChange}
              className={`form-input ${
                formErrors.message ? "error-border" : ""
              }`}
              rows="4"
            ></textarea>
            <div className="error-text">{formErrors.message || "\u00A0"}</div>

            <button className="contact-secondary-button" type="submit">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>

      <Snackbar
        open={openAlert}
        autoHideDuration={4000}
        onClose={() => setOpenAlert(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={() => setOpenAlert(false)}
          severity={alertSeverity}
          sx={{ width: "100%" }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Contact;
