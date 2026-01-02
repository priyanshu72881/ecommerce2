export default function Banner() {
  return (
    <section
      className="relative w-full h-[70vh] bg-cover bg-center bg-no-repeat flex items-center justify-center text-center px-4"
      style={{ backgroundImage: "url('/Section.png')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Text Content */}
      {/* <div className="relative z-10 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Fresh Vegetables <br /> Big Discount
        </h1>

        <p className="text-gray-200 mt-4 text-lg">
          Sign up for the daily newsletter
        </p>

        <button className="mt-6 px-8 py-3 rounded-lg text-lg" style={{ background: 'var(--store-primary, #16a34a)', color: 'var(--store-active-text, #fff)' }}>
          Shop Now
        </button>
      </div> */}
    </section>
  );
}
