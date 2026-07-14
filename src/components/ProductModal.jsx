import { motion, AnimatePresence } from "framer-motion";

export default function ProductModal({
    open,
    product,
    onClose,
    setCartOpen,
}) {
    return (
        <AnimatePresence>
            {open && product && (
                <motion.div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        initial={{
                            scale: 0.8,
                            opacity: 0,
                        }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                        }}
                        exit={{
                            scale: 0.8,
                            opacity: 0,
                        }}
                        className="bg-[#111] border border-white/10 rounded-3xl max-w-lg w-full overflow-hidden"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-80 object-cover"
                        />

                        <div className="p-6">
                            <h2 className="text-3xl font-bold">
                                {product.name}
                            </h2>

                            <p className="text-lime-400 text-2xl mt-3">
                                ₹{product.price}
                            </p>

                            <p className="text-white/60 mt-4">
                                {product.description}
                            </p>

                            <div className="flex gap-4 mt-8">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-3 border border-white/20 rounded-xl"
                                >
                                    Close
                                </button>

                                <button
                                    onClick={() => {
                                        onClose();
                                        setCartOpen(true);
                                    }}
                                    className="flex-1 py-3 bg-white text-black rounded-xl font-bold"
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
    const [productModal, setProductModal] =
        useState(false);

    const [selectedProduct, setSelectedProduct] =
        useState(null);
}
