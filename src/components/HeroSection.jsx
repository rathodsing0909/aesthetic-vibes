import { motion } from "framer-motion";
import hero from "../assets/hero.png";


export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen md:mt-10 mt-10 flex items-center text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[0.3em] text-lime-400">
            ⚡Power You Can Trust _______
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mt-4">
            <span id="brandName" className="block bg-gradient-to-r from-lime-400 to-white bg-clip-text text-transparent">
              RJ  <span className="text-white">Power</span>
            </span>
            Hub
          </h1>

          <p className="mt-3 text-white/80 text-xl">
            Original Charging Accessories <br /> For Every Device..
          </p>

          <a href="#main">
            <button className="mt-8 px-8 py-4 bg-white text-black rounded-2xl font-semibold">
              Explore Products
            </button>
          </a>
           <p className="mt-4 tracking-[0.1em] text-lime-400">
            📍Delivering Only Dewas
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src={hero}
            alt=""
            className="rounded-3xl shadow-2xl "
          />
        </motion.div>

      </div>
    </section>
  );
}