import { motion } from "framer-motion";

const features = [
  "Premium Quality Products",
  "Fast Shipping",
  "Trusted WhatsApp Orders",
  "Affordable Prices",
];

export default function WhyUs() {
  return (
    <section
      id="whyus"
      className="min-h-screen flex items-center py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl"
            >
              <h3 className="text-2xl">
                ✨ {item}
              </h3>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}