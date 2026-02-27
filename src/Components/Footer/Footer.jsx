import FooterImg from "../../assets/footer.jpg";
import { motion } from "framer-motion";

const bgImage = {
  backgroundImage: `url(${FooterImg})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
};
const Footer = () => {
  return (
    <motion.footer style={bgImage} 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5, delay:0.5}}
    className="h-[500px] mt-16 bg-brandDark relative flex items-end justify-center">
        {/* black overlay */}
      <div
        className="absolute inset-0 bg-gradient-radial from-transparent  via-black/50 to-black z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 0, 0, 0.3)50%), rgba(11, 11, 13, 0.5)70%, rgba(11, 11, 13, 0.8)90% )",
        }}
      ></div>

      <p className="relative z-20 mb-6 ">@ 2025. All right resered | Web_vlog :</p>
    </motion.footer>
  );
};

export default Footer;
