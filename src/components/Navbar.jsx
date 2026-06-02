import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <div className="backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

         
            <img
              src={logo}
              alt="Vibes With RJ"
              className="w-20 h-20 rounded-full"
            />

          <div className="hidden md:flex gap-8 text-white/70">
            <a href="#hero">Home</a>
            <a href="#main">Products</a>
            <a href="#small">Essentials</a>
            <a href="#whyus">Why Us</a>
          </div>

        </div>
      </div>
    </motion.nav>
  );
}