import { motion } from "framer-motion";
import products from "./data/Product";

export default function SmallProducts({
      setSelectedProduct,
  setProductModal,
}
) {
    const smallProducts = products.filter(
        (p) => p.type === "small"
    );

    return (
        <section
            id="small"
            className="min-h-screen py-24"
        >
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-16">
                    Small Essentials
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {smallProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{
                                opacity: 0,
                                y: 80,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                            transition={{
                                duration: 0.6,
                            }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-64 w-full object-cover"
                            />

                            <div className="p-6">

                                <h3 className="text-2xl font-bold">
                                    {product.name}
                                </h3>

                                <p className="text-white/60 mt-2">
                                    {product.description}
                                </p>

                                <p className="mt-4 text-pink-400 font-bold text-xl">
                                    ₹{product.price}
                                </p>

                                <button
                                    onClick={() => {
                                        setSelectedProduct(product);
                                        setProductModal(true);
                                    }}
                                    className="mt-5 w-full py-3 rounded-xl bg-white text-black font-semibold"
                                >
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