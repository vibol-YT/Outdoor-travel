import { useEffect } from "react";
import Explore from "./Components/Explore/Explore";
import Footer from "./Components/Footer/Footer";
import Hero from "./Components/Hero/Hero";
import Journal from "./Components/Journal/Journal";
import Navbar from "./Components/Navbar/Navbar";
import HeroImg from "./assets/hero.jpg";
import AOS from "aos";
import "aos/dist/aos.css";


const bgImage = {
  backgroundImage: `url(${HeroImg})`,
  backgroundSize: "cover",
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  position: "relative",
};

const App = () => {

  useEffect(()=> {
    AOS.init({
      duration:1000,
      once: true,
      easing: "ease-in-out",
    });
  })

  return (
    <div className="overflow-x-hidden bg-brandDark text-white">
      <div style={bgImage}>
        <Navbar />
        <Hero />
      </div>
      <Explore/>
      <Journal/>
      <Footer/> 
    </div>
  );
};

export default App;
