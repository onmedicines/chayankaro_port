import React from "react";
import { Box, Button, Divider, Typography, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
// import Navbar from "../Components/Navbar";

// Array-driven content
const terms = [
  {
    title: "Scope of Services",
    description:
      "Chayan Karo enables customers to book at-home personal care, wellness, and repair services via our digital platform. The actual services are delivered by independent professionals ('Service Providers').",
  },
  {
    title: "Independent Contractor Clause",
    description:
      "All service providers listed on Chayan Karo are independent contractors. They are not employees, agents, or representatives of the Company. While we facilitate bookings and payments, the execution of services remains the sole responsibility of the service provider.",
  },
  {
    title: "Background Verification",
    description:
      "We undertake reasonable efforts, including police verification, reference checks, and skill screening before onboarding service providers. However, we do not guarantee the accuracy, behavior, or reliability of any third-party individual or service provider.",
  },
  {
    title: "Limitation of Liability",
    description:
      "The Company is not liable for personal injury, allergic reactions, or medical complications resulting from a service; theft, loss, or damage to property during the service; or misconduct or criminal actions by service providers. Verified claims may be considered for support or compensation at our discretion.",
  },
  {
    title: "Indemnity",
    description:
      "You agree to indemnify and hold harmless Chayan Karo from any claims, damages, or legal proceedings arising out of misuse of the service, breach of terms, or negligence in permitting a service provider into your premises.",
  },
  {
    title: "Cancellations & Refunds",
    description:
      "Customers may cancel or reschedule a booking as per our cancellation policy. Refunds, if applicable, will be processed within 5–7 business days. We reserve the right to deny refunds for no-show, last-minute cancellations, or false claims.",
  },
  {
    title: "Service Guarantee",
    description:
      "In the event of a verified deficiency in service, the customer may report it within 24 hours. We will investigate and may offer rework/replacement, partial/full refund, or blacklist the service provider.",
  },
  {
    title: "Data Privacy",
    description:
      "Customer data is collected only for booking and service execution. We do not share personal data with service providers beyond what is necessary to deliver the booked service. Refer to our Privacy Policy for more information.",
  },
  {
    title: "Jurisdiction & Dispute Resolution",
    description:
      "Any dispute arising under these terms shall be governed by the laws of India. Courts at [Your City] shall have exclusive jurisdiction. Disputes may be referred to arbitration under the Arbitration and Conciliation Act, 1996.",
  },
  {
    title: "Customer Support",
    description: "📞 +91-8188887384 / 8299217231\n📧 chayankaroindia@gmail.com",
  },
];

// Reusable TermCard component with your preferred aesthetic
function TermCard({ title, description }) {
  return (
    <Box
      sx={{
        my: 2,
        backgroundColor: "#fef6f2",
        borderLeft: "4px solid #e37c2d",
        padding: 2,
        borderRadius: 2,
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: "bold", color: "#000" }}
      >
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: "#333" }}>
        {description}
      </Typography>
    </Box>
  );
}

// Main Terms and Conditions page component (no card styling at the top level)
export default function TermsPage() {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1); // Go back to previous route
  };

  return (
    <div className="TermsPage">
      {/* <Navbar />*/}
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Header */}
        <Box
          sx={{
            backgroundColor: "#e37c2d",
            color: "white",
            py: 2,
            mb: 3,
            borderRadius: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Terms of Service & Legal Disclaimer
          </Typography>
        </Box>

        {/* Page content—no outer card, just semantic sectioning */}
        <Box sx={{ p: 2 }}>
          <Typography variant="body2" gutterBottom>
            <strong>Effective Date:</strong> 01-04-2025
          </Typography>
          <Typography variant="body2" gutterBottom>
            <strong>Platform Owner:</strong> Chayan Karo Private Limited
            ("Company")
          </Typography>
          <Divider sx={{ my: 2 }} />

          {/* Render all terms */}
          {terms.map((term, index) => (
            <React.Fragment key={index}>
              <TermCard title={term.title} description={term.description} />
              <Divider sx={{ my: 2 }} />
            </React.Fragment>
          ))}

          {/* Disclaimer section */}
          <Box
            sx={{
              backgroundColor: "#fff3e5",
              borderLeft: "4px solid #e37c2d",
              p: 2,
              borderRadius: 2,
              my: 2,
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="#e37c2d" mb={1}>
              Disclaimer
            </Typography>
            <Typography variant="body1">
              The Company shall not be responsible for any loss, harm, or damage
              suffered by a customer as a result of availing services through
              the platform, unless proven to be caused by gross negligence on
              part of the Company.
            </Typography>
          </Box>
        </Box>

        {/* Back button */}
        <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
          <Button
            onClick={handleBack}
            variant="contained"
            sx={{
              backgroundColor: "#e37c2d",
              "&:hover": { backgroundColor: "#c76d26" },
              fontWeight: "bold",
            }}
          >
            Back
          </Button>
        </Box>
      </Container>
      <Footer />
    </div>
  );
}
