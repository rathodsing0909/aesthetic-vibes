import { AnimatePresence, motion } from "framer-motion";

export default function SuccessPopup({
  show,
  setShow,
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center"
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
            className="bg-[#111] border border-white/10 p-8 rounded-3xl max-w-md text-center"
          >
            <div className="text-6xl mb-4">
              ✅
            </div>

            <h2 className="text-3xl font-bold">
              Order Placed!
            </h2>

            <p className="text-white/60 mt-4">
              Thank you for choosing
              Aesthetic Vibes ✨
            </p>

            <p className="text-white/60 mt-2">
              We will contact you shortly.
            </p>

            <p className="text-pink-400 mt-4">
              Estimated delivery:
              2–5 business days
            </p>

            <button
              onClick={() => setShow(false)}
              className="mt-6 px-6 py-3 bg-white text-black rounded-xl"
            >
              Continue Shopping
            </button>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}