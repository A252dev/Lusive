export default function InfoSection() {
  return (
    <section className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover brightness-110"
      >
        <source src="/img/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-x-0 top-0 h-32 sm:h-48 bg-gradient-to-b from-[#070D22] via-[#070D22]/40 to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 h-32 sm:h-48 bg-gradient-to-t from-[#070D22] via-[#070D22]/40 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1000px] px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 lg:gap-12">
          <div className="flex flex-col items-center text-center">
            <h3 className="text-white font-[550] text-4xl sm:text-4xl lg:text-5xl">
              3,5M+
            </h3>

            <p className="text-[#D4D4D8] mt-3 sm:mt-5 text-base sm:text-lg">
              Products Sold
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h3 className="text-white font-[550] text-4xl sm:text-4xl lg:text-5xl">
              200K+
            </h3>

            <p className="text-[#D4D4D8] mt-3 sm:mt-5 text-base sm:text-lg">
              Satisfied Customers
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h3 className="text-white font-[550] text-4xl sm:text-4xl lg:text-5xl">
              4.99
            </h3>

            <p className="text-[#D4D4D8] mt-3 sm:mt-5 text-base sm:text-lg">
              Average Rating
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
