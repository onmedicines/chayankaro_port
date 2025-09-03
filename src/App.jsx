import "./App.css";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Work from "./Components/Work/Work";
import Service from "./Components/Service/Service";
import Plan from "./Components/Plan/Plan";
import Testimonial from "./Components/Testimonial/Testimonial";
import Contact from "./Components/Contact/Contact";
import FAQ from "./Components/FAQ/FAQ";
import Footer from "./Components/Footer/Footer";
import GoToTopButton from "./Components/GoToTopButton";
import Mission from "./Components/Mission/Mission";
import WorkState from "./Components/WorkState/WorkState";

function App() {
  return (
    <>
      <div className="App">
        <Home />
        <About />
        <Mission />
        <Service />
        <Work />
        <WorkState />
        <Plan />
        <Testimonial />
        <Contact />
        <FAQ />
      </div>
      <Footer />
      <GoToTopButton />
    </>
  );
}

export default App;
