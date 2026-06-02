import { motion } from "framer-motion";
import products from "./data/Product";

export default function MainProducts({
    setSelectedProduct,
  setProductModal,
}
) {
  const mainProducts = products.filter(
    (p) => p.type === "main"
  );

  return (
    <section
      id="main"
      className="min-h-screen flex items-center py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Main Products
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {mainProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-[400px] w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-3xl font-bold">
                  {product.name}
                </h3>

                <p className="text-white/60 mt-4">
                  {product.description}
                </p>

                <button  onClick={() => {
    setSelectedProduct(product);
    setProductModal(true);
  }}
                  className="mt-6 px-6 py-3 bg-white text-black rounded-xl font-semibold">
                  View Product
                </button>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}