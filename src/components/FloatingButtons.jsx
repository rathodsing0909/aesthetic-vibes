export default function FloatingButtons({
  setCartOpen,
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">

      <button
        onClick={() => setCartOpen(true)}
        className="h-14 w-14 rounded-full bg-white text-black text-xl shadow-xl"
      >
        🛒
      </button>

      <a
        href="https://wa.me/919993452458"
        target="_blank"
        rel="noreferrer"
        className="h-14 w-14 flex items-center justify-center rounded-full bg-green-500 text-xl shadow-xl"
      >
        💬
      </a>

    </div>
  );
}