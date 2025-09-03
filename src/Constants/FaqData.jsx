import {
  FaQuestionCircle,
  FaTicketAlt,
  FaCreditCard,
  FaSearchLocation,
  FaFingerprint,
} from "react-icons/fa";
import { RiCalendarScheduleFill } from "react-icons/ri";

export const faqItems = [
  {
    icon: <FaQuestionCircle className="faq-icon" />,
    title: "How is chayankaro.com different?",
    description:
      "We let you choose your professional. View profiles, compare prices, read reviews.",
  },
  {
    icon: <FaFingerprint className="faq-icon" />,
    title: "Are the professionals verified?",
    description:
      "Yes. All professionals are verified and have passed a background check.",
  },
  {
    icon: <FaTicketAlt className="faq-icon" />,
    title: "How to book?",
    description:
      "Pick a service, choose a provider, and schedule your service. It’s that simple.",
  },
  {
    icon: <RiCalendarScheduleFill className="faq-icon" />,
    title: "Can I reschedule/cancel?",
    description: "Yes, up to 2 hours before appointment.",
  },
  {
    icon: <FaCreditCard className="faq-icon" />,
    title: "Payment options?",
    description: "We accept cash, credit/debit cards, and online payments.",
  },
  {
    icon: <FaSearchLocation className="faq-icon" />,
    title: "Where are you available?",
    description: "Currently live in Lucknow, expanding soon!",
  },
];
