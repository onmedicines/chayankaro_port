import React from "react";
import "./FAQ.css";
import { faqItems } from "../../Constants/FaqData";

export default function FAQ() {
  return (
    <div className="faq-section">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h2 className="primary-heading">FAQ</h2>
        <p className="primary-text">
          Find the answers for the most frequently asked questions below
        </p>
      </div>

      <div className="faq-grid">
        {faqItems.map((item, index) => (
          <div className="faq-card" key={index}>
            <div className="faq-header">
              {item.icon}
              <h3 className="faq-question">{item.title}</h3>
            </div>
            <p className="faq-answer">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
