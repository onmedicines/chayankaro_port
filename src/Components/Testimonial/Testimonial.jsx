import React from "react";
import { TestimonialData } from "../../Constants/Data";
import { Rating } from "@mui/material";
import NextBtn from "./NextBtn";
import PrevButton from "./PrevButton";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./Testimonial.css";

const cards = (data) => {
  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    const initials = parts[0]?.charAt(0) + (parts[1]?.charAt(0) || "");
    return initials.toUpperCase();
  };
  return (
    <div className="testimonial-section-bottom">
      <div className="initial-circle ">{getInitials(data.userName)}</div>
      <p>{data.review}</p>
      <div className="testimonials-stars-container">
        <Rating
          name="simple-controlled"
          value={data.stars}
          readOnly
          classes={{ iconFilled: "color: #e37d2c" }}
        />
      </div>
      <h2>{data.userName}</h2>
    </div>
  );
};
const Testimonial = () => {
  const settings = {
    dots: true,
    fade: true,
    autoplay: true,
    infinite: true,
    speed: 500,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    nextArrow: (
      <NextBtn className="ft-slick__next" icon={ArrowForwardIosIcon} />
    ),
    prevArrow: (
      <PrevButton className="ft-slick__prev" icon={ArrowBackIosIcon} />
    ),
    appendDots: (dots) => <ul>{dots}</ul>,
    customPaging: (i) => (
      <div className="ft-slick__dots--custom">
        <div className="loading" />
      </div>
    ),
  };
  return (
    <div className="work-section-wrapper" id="testimonial">
      <div className="work-section-top">
        <h2 className="primary-heading">What They Are Saying</h2>
        <p className="primary-text">
          See why people choose us for seamless services and unforgettable
          experiences.
        </p>
      </div>
      <Slider {...settings}>{TestimonialData.map(cards)}</Slider>
    </div>
  );
};

export default Testimonial;
// import React from "react";
// import { useKeenSlider } from "keen-slider/react";
// import "keen-slider/keen-slider.min.css";
// import { Rating } from "@mui/material";
// import { TestimonialData } from "../Constants/Data";

// const Testimonial = () => {
//   const [sliderRef] = useKeenSlider({
//     loop: true,
//     slides: {
//       perView: 3,
//       spacing: 30,
//     },
//     centered: true,
//     slideChanged(s) {
//       const cards = document.querySelectorAll(".testimonial-card");
//       cards.forEach((card, index) => {
//         card.classList.remove("active", "side");
//         if (index === s.track.details.rel + 1) card.classList.add("side");
//         if (index === s.track.details.rel + 2) card.classList.add("active");
//         if (index === s.track.details.rel + 3) card.classList.add("side");
//       });
//     },
//   });

//   const getInitials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("")
//       .toUpperCase();

//   return (
//     <div className="testimonial-wrapper">
//       <h2 className="testimonial-heading">What They Are Saying</h2>
//       <p className="testimonial-subtext">
//         See why people choose us for seamless services and unforgettable experiences.
//       </p>

//       <div ref={sliderRef} className="keen-slider testimonial-slider">
//         {TestimonialData.map((data, i) => (
//           <div className="keen-slider__slide testimonial-card" key={i}>
//             <div className="testimonial-avatar">{getInitials(data.userName)}</div>
//             <p className="testimonial-text">"{data.review}"</p>
//             <Rating
//               value={data.stars}
//               readOnly
//               precision={0.5}
//               sx={{ color: "#ff7a00", mb: 1 }}
//             />
//             <h4 className="testimonial-name">{data.userName}</h4>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Testimonial;
