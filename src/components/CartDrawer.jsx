import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer({
  cartOpen,
  setCartOpen,
  product,
  quantity,
  setQuantity,
  formData,
  setFormData,
  setShowSuccess,
}) {
  const handleOrder = () => {

  if (
    !formData.fullName ||
    !formData.phone ||
    !formData.address
  ) {
    alert("Please fill all required fields");
    return;
  }

  const message = `
🛍️ NEW ORDER

━━━━━━━━━━━━

📦 Product: ${product?.name}

💰 Price: ₹${product?.price}

🔢 Quantity: ${quantity}

💵 Total: ₹${(product?.price || 0) * quantity}

━━━━━━━━━━━━

👤 Customer Details

Name: ${formData.fullName}

Phone: ${formData.phone}

Address: ${formData.address}

Nearby Landmark: ${formData.nearby}

━━━━━━━━━━━━

Please confirm this order.
`;

  window.open(
    `https://wa.me/919993452458?text=${encodeURIComponent(message)}`
  );

  setCartOpen(false);

  setShowSuccess(true);
};

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ x: 500 }}
          animate={{ x: 0 }}
          exit={{ x: 500 }}
          className="fixed right-0 top-0 h-screen w-[400px] bg-[#111] border-l border-white/10 z-50 p-6 overflow-y-auto"
        >

          <div className="flex justify-between items-center ">
            <h2 className="text-3xl font-bold">
              Checkout
            </h2>

            <button
              onClick={() => setCartOpen(false)}
              className="text-2xl"
            >
              ✕
            </button>
          </div>

          <p>{product?.name}</p>

          <p className="text-pink-400 mb-5">
            ₹{product?.price}
          </p>

          <label>Quantity</label>

          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
            className="w-full mt-2 mb-5 p-3 rounded-xl bg-black border border-white/10"
          />

          <input
            placeholder="Full Name"
            className="w-full p-3 rounded-xl bg-black border border-white/10 mb-4"
            onChange={(e) =>
              setFormData({
                ...formData,
                fullName: e.target.value,
              })
            }
          />

          <input
            placeholder="Phone Number"
            className="w-full p-3 rounded-xl bg-black border border-white/10 mb-4"
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />

          <textarea
            placeholder="Address"
            className="w-full p-3 rounded-xl bg-black border border-white/10 mb-4"
            onChange={(e) =>
              setFormData({
                ...formData,
                address: e.target.value,
              })
            }
          />

          <input
            placeholder="Nearby Landmark"
            className="w-full p-3 rounded-xl bg-black border border-white/10 mb-6"
            onChange={(e) =>
              setFormData({
                ...formData,
                nearby: e.target.value,
              })
            }
          />

          <div className="mb-5 p-4 rounded-xl bg-black border border-white/10">
  <p>Price: ₹{product?.price}</p>

  <p>Quantity: {quantity}</p>

  <p className="text-pink-400 font-bold mt-2">
    Total: ₹{(product?.price || 0) * quantity}
  </p>


          <button
            onClick={handleOrder}
            className="w-full py-4 bg-green-500 rounded-xl font-bold"
          >
            Order On WhatsApp
          </button>

</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}