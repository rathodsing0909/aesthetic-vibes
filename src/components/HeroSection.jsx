import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen md:mt-25 flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[0.3em] text-pink-400">
            Aesthetic Vibes
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mt-4">
            Transform
            <span className="block bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Your Room
            </span>
          </h1>

          <p className="mt-6 text-white/70">
            Premium aesthetic products for your dream setup.
          </p>
          
          <a href="#main">
          <button className="mt-8 px-8 py-4 bg-white text-black rounded-2xl font-semibold">
            Explore Products
          </button>
          </a>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/products/hero.png"
            alt="Galaxy Projector"
            className="rounded-3xl shadow-2xl "
          />
        </motion.div>

      </div>
    </section>
  );
}