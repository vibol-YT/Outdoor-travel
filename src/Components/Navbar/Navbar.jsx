import Logo from "../../assets/logo.png";
import { SlideBottom } from "../../Utility/Animation";
import { motion } from "framer-motion";
const Navbar = () => {
  return (
    <nav className="container text-xs md:text-lg flex flex-row justify-around items-center py-4 md:py-6 uppercase font-semibold relative z-20 ">
      <motion.a
        variants={SlideBottom(0)}
        initial="hidden"
        animate="visible"
        href="/"
      >
        About
      </motion.a>
      <motion.a
        variants={SlideBottom(0.2)}
        initial="hidden"
        animate="visible"
        href="#explore"
      >
        Explore
      </motion.a>
      <motion.a
        variants={SlideBottom(0.4)}
        initial="hidden"
        animate="visible"
        href="#"
      >
        <img src={Logo} alt="" className="w-14" />
      </motion.a>
      <motion.a
        variants={SlideBottom(0.6)}
        initial="hidden"
        animate="visible"
        href="#journal"
      >
        Journal
      </motion.a>
      <motion.a
        variants={SlideBottom(0.8)}
        initial="hidden"
        animate="visible"
        href="#search"
      >
        Search
      </motion.a>
    </nav>
  );
};

export default Navbar;
